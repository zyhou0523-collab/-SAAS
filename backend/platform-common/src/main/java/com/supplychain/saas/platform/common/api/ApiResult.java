package com.supplychain.saas.platform.common.api;

import java.time.Instant;

public record ApiResult<T>(
    int code,
    String message,
    T data,
    String traceId,
    String timestamp
) {

    public static <T> ApiResult<T> ok(T data) {
        return new ApiResult<>(0, "ok", data, null, Instant.now().toString());
    }

    public static <T> ApiResult<T> ok(T data, String traceId) {
        return new ApiResult<>(0, "ok", data, traceId, Instant.now().toString());
    }

    public static ApiResult<Void> fail(int code, String message, String traceId) {
        return new ApiResult<>(code, message, null, traceId, Instant.now().toString());
    }
}
