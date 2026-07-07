package com.supplychain.saas.platform.bootstrap.foundation;

public final class TenantContextHolder {

    private static final ThreadLocal<TenantContext> CONTEXT = ThreadLocal.withInitial(TenantContext::anonymous);

    private TenantContextHolder() {
    }

    public static TenantContext getContext() {
        return CONTEXT.get();
    }

    public static void setContext(TenantContext context) {
        CONTEXT.set(context == null ? TenantContext.anonymous() : context);
    }

    public static void clear() {
        CONTEXT.remove();
    }
}

