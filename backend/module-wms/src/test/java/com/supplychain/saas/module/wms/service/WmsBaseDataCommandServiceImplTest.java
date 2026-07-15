package com.supplychain.saas.module.wms.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.supplychain.saas.module.wms.dto.WmsAreaUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsLocationUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsWarehouseUpsertRequest;
import com.supplychain.saas.module.wms.repository.WmsPreviewBaseDataCommandRepository;
import org.junit.jupiter.api.Test;

class WmsBaseDataCommandServiceImplTest {

    private final WmsBaseDataCommandService service = new WmsBaseDataCommandServiceImpl(new WmsPreviewBaseDataCommandRepository());

    @Test
    void warehouseCreateUpdateEnableDisableIsTenantScoped() {
        var create = service.createWarehouse("T10001", new WmsWarehouseUpsertRequest(
            "T10001", "WH-S65", "Stage 6.5 Warehouse", "RAW", "WH-S65", "PLANT-A", "SL-RAW", "unit test"
        ));

        assertThat(create.status()).isEqualTo("ENABLED");
        assertThat(create.attributes()).containsEntry("inventoryMutation", "disabled");
        assertThat(service.updateWarehouse("T10001", "WH-S65", new WmsWarehouseUpsertRequest(
            "T10001", "WH-S65", "Stage 6.5 Warehouse Updated", "RAW", "WH-S65", "PLANT-A", "SL-RAW", "unit test"
        )).action()).isEqualTo("update");
        assertThat(service.disableWarehouse("T10001", "WH-S65").status()).isEqualTo("DISABLED");
        assertThat(service.enableWarehouse("T10001", "WH-S65").status()).isEqualTo("ENABLED");
    }

    @Test
    void areaAndLocationCommandsValidateTenantAndHierarchy() {
        service.createWarehouse("T10001", new WmsWarehouseUpsertRequest(
            "T10001", "WH-S65-H", "Hierarchy Warehouse", "RAW", "WH-S65-H", "PLANT-A", "SL-RAW", "unit test"
        ));
        assertThat(service.createArea("T10001", new WmsAreaUpsertRequest(
            "T10001", "1", "WH-S65-H", "A-S65", "Stage Area", "RECEIVING", "unit test"
        )).resource()).isEqualTo("areas");
        assertThat(service.createLocation("T10001", new WmsLocationUpsertRequest(
            "T10001", "1", "WH-S65-H", "1", "A-S65", "L-S65", "Stage Location", "DOCK", "unit test"
        )).resource()).isEqualTo("locations");

        assertThatThrownBy(() -> service.disableArea("T10001", "A-S65"))
            .isInstanceOf(IllegalStateException.class)
            .hasMessageContaining("enabled location");
    }

    @Test
    void crossTenantWriteIsRejected() {
        assertThatThrownBy(() -> service.createWarehouse("T10001", new WmsWarehouseUpsertRequest(
            "T10002", "WH-X", "Wrong Tenant", "RAW", "WH-X", "PLANT-A", "SL-RAW", "unit test"
        ))).isInstanceOf(IllegalArgumentException.class)
            .hasMessageContaining("tenant_id mismatch");
    }
}
