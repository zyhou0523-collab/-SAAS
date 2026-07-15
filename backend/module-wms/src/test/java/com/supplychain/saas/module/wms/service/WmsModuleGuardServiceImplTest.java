package com.supplychain.saas.module.wms.service;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class WmsModuleGuardServiceImplTest {

    private final WmsModuleGuardService service = new WmsModuleGuardServiceImpl();

    @Test
    void enabledTenantCanAccessWms() {
        assertThat(service.canAccess("T10001", false)).isTrue();
    }

    @Test
    void disabledTenantCannotAccessWms() {
        assertThat(service.canAccess("T10002", false)).isFalse();
    }

    @Test
    void platformSuperAdminCanAccessWithoutTenant() {
        assertThat(service.canAccess(null, true)).isTrue();
    }
}
