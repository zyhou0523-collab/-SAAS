package com.supplychain.saas.platform.bootstrap.api;

import com.supplychain.saas.platform.common.api.ApiErrorCodes;
import com.supplychain.saas.platform.common.api.ApiResult;
import jakarta.servlet.http.HttpServletRequest;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(SecurityException.class)
    @ResponseStatus(HttpStatus.FORBIDDEN)
    public ApiResult<Void> handleSecurity(SecurityException exception, HttpServletRequest request) {
        return ApiResult.fail(ApiErrorCodes.FORBIDDEN, exception.getMessage(), traceId(request));
    }

    @ExceptionHandler(IllegalArgumentException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ApiResult<Void> handleBadRequest(IllegalArgumentException exception, HttpServletRequest request) {
        return ApiResult.fail(ApiErrorCodes.BAD_REQUEST, exception.getMessage(), traceId(request));
    }

    @ExceptionHandler(Exception.class)
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    public ApiResult<Void> handleInternal(Exception exception, HttpServletRequest request) {
        return ApiResult.fail(ApiErrorCodes.INTERNAL_ERROR, "Internal server error", traceId(request));
    }

    private String traceId(HttpServletRequest request) {
        String traceId = request.getHeader("X-Trace-Id");
        return traceId == null || traceId.isBlank() ? UUID.randomUUID().toString() : traceId;
    }
}
