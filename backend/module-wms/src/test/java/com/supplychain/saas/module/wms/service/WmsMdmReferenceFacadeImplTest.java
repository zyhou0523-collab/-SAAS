package com.supplychain.saas.module.wms.service;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class WmsMdmReferenceFacadeImplTest {

    private final WmsMdmReferenceFacade facade = new WmsMdmReferenceFacadeImpl();

    @Test
    void optionsFilterByTenantTypeAndKeyword() {
        var options = facade.options("material", "T10001", "steel");

        assertThat(options).hasSize(1);
        assertThat(options.get(0).referenceCode()).isEqualTo("RM-STEEL-01");
        assertThat(options.get(0).tenantId()).isEqualTo("T10001");
    }

    @Test
    void referencesForInboundOrdersUseSupplierReferences() {
        var options = facade.referencesFor("inbound-orders", "T10001");

        assertThat(options).anyMatch(option -> "supplier".equals(option.referenceType()));
    }

    @Test
    void stage64ReferenceTypesAreTenantScoped() {
        assertThat(facade.options("plant", "T10001", null)).allMatch(option -> "T10001".equals(option.tenantId()));
        assertThat(facade.options("storage-location", "T10002", "raw")).allMatch(option -> "T10002".equals(option.tenantId()));
        assertThat(facade.options("warehouse", "T10002", null)).extracting("referenceCode").contains("WH-B-RAW");
        assertThat(facade.options("area", "T10002", null)).extracting("referenceCode").contains("B-RCV");
        assertThat(facade.options("location", "T10002", null)).extracting("referenceCode").contains("B-RCV-01");
        assertThat(facade.options("supplier", "T10001", "alpha")).extracting("referenceCode").contains("SUP-ALPHA");
        assertThat(facade.options("customer", "T10001", "beta")).extracting("referenceCode").contains("CUS-BETA");
    }
}
