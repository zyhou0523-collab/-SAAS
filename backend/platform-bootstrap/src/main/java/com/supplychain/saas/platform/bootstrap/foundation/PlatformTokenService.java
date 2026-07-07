package com.supplychain.saas.platform.bootstrap.foundation;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Instant;
import java.util.Base64;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class PlatformTokenService {

    private static final String HMAC_ALGORITHM = "HmacSHA256";
    private static final Base64.Encoder ENCODER = Base64.getUrlEncoder().withoutPadding();
    private static final Base64.Decoder DECODER = Base64.getUrlDecoder();

    @Value("${platform.security.token-secret:change-me-before-production}")
    private String tokenSecret;

    @Value("${platform.security.token-ttl-seconds:7200}")
    private long tokenTtlSeconds;

    public String issueToken(TenantContext context) {
        long expireAt = Instant.now().plusSeconds(tokenTtlSeconds).getEpochSecond();
        String payload = String.join(
            "\n",
            value(context.tenantId()),
            value(context.tenantCode()),
            value(context.userId()),
            value(context.username()),
            Boolean.toString(context.platformSuperAdmin()),
            Long.toString(expireAt)
        );
        String encodedPayload = ENCODER.encodeToString(payload.getBytes(StandardCharsets.UTF_8));
        return encodedPayload + "." + sign(encodedPayload);
    }

    public TenantContext parseBearerToken(String authorizationHeader) {
        if (authorizationHeader == null || !authorizationHeader.startsWith("Bearer ")) {
            return null;
        }
        return parseToken(authorizationHeader.substring("Bearer ".length()).trim());
    }

    public TenantContext parseToken(String token) {
        String[] parts = token.split("\\.", 2);
        if (parts.length != 2) {
            throw new SecurityException("Invalid token format");
        }

        String expectedSignature = sign(parts[0]);
        if (!MessageDigest.isEqual(
            expectedSignature.getBytes(StandardCharsets.UTF_8),
            parts[1].getBytes(StandardCharsets.UTF_8)
        )) {
            throw new SecurityException("Invalid token signature");
        }

        String payload = new String(DECODER.decode(parts[0]), StandardCharsets.UTF_8);
        String[] fields = payload.split("\n", -1);
        if (fields.length != 6) {
            throw new SecurityException("Invalid token payload");
        }

        long expireAt = Long.parseLong(fields[5]);
        if (Instant.now().getEpochSecond() > expireAt) {
            throw new SecurityException("Token expired");
        }

        return new TenantContext(
            blankToNull(fields[0]),
            blankToNull(fields[1]),
            blankToNull(fields[2]),
            blankToNull(fields[3]),
            Boolean.parseBoolean(fields[4])
        );
    }

    private String sign(String value) {
        try {
            Mac mac = Mac.getInstance(HMAC_ALGORITHM);
            mac.init(new SecretKeySpec(tokenSecret.getBytes(StandardCharsets.UTF_8), HMAC_ALGORITHM));
            return ENCODER.encodeToString(mac.doFinal(value.getBytes(StandardCharsets.UTF_8)));
        } catch (Exception exception) {
            throw new IllegalStateException("Unable to sign platform token", exception);
        }
    }

    private String value(String value) {
        return value == null ? "" : value;
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value;
    }
}
