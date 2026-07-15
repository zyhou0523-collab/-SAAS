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
}
