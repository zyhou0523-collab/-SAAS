package com.supplychain.saas.platform.bootstrap.foundation;

import java.io.IOException;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class TenantContextFilter extends OncePerRequestFilter {

    private final PlatformTokenService tokenService;

    public TenantContextFilter(PlatformTokenService tokenService) {
        this.tokenService = tokenService;
    }

    @Override
    protected void doFilterInternal(
        HttpServletRequest request,
        HttpServletResponse response,
        FilterChain filterChain
    ) throws ServletException, IOException {
        TenantContext context;
        try {
            context = resolveContext(request);
        } catch (SecurityException exception) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json;charset=UTF-8");
            response.getWriter().write("{\"code\":401,\"message\":\"" + exception.getMessage() + "\",\"data\":null}");
            return;
        }

        TenantContextHolder.setContext(context);
        try {
            filterChain.doFilter(request, response);
        } finally {
            TenantContextHolder.clear();
        }
    }

    private TenantContext resolveContext(HttpServletRequest request) {
        TenantContext tokenContext = tokenService.parseBearerToken(request.getHeader("Authorization"));
        if (tokenContext != null) {
            return tokenContext;
        }

        String tenantId = blankToNull(request.getHeader("X-Tenant-Id"));
        String tenantCode = blankToNull(request.getHeader("X-Tenant-Code"));
        String userId = blankToNull(request.getHeader("X-User-Id"));
        String username = blankToNull(request.getHeader("X-Username"));
        boolean superAdmin = "true".equalsIgnoreCase(request.getHeader("X-Platform-Super-Admin"));
        return new TenantContext(tenantId, tenantCode, userId, username, superAdmin);
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value;
    }
}
