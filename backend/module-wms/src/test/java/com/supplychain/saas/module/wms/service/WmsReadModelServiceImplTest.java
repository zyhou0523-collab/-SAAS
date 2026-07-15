package com.supplychain.saas.module.wms.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.supplychain.saas.module.wms.query.WmsPageQuery;
import com.supplychain.saas.module.wms.repository.WmsPreviewReadModelRepository;
import com.supplychain.saas.module.wms.vo.WmsReadModelRowVO;
import com.supplychain.saas.platform.common.api.PageResult;
import org.junit.jupiter.api.Test;

class WmsReadModelServiceImplTest {

    private final WmsMdmReferenceFacade mdmReferenceFacade = new WmsMdmReferenceFacadeImpl();
    private final WmsReadModelService service = new WmsReadModelServiceImpl(mdmReferenceFacade, new WmsPreviewReadModelRepository());

    @Test
    void listFiltersByTenantAndWarehouse() {
        WmsPageQuery query = query("T10001", null, null, null, "WH-A-RAW", null, null, null, null, null);

        PageResult<WmsReadModelRowVO> result = service.list("inventories", query);

        assertThat(result.total()).isEqualTo(1);
        assertThat(result.list()).allMatch(row -> "T10001".equals(row.tenantId()));
        assertThat(result.list().get(0).warehouseCode()).isEqualTo("WH-A-RAW");
    }

    @Test
    void listFiltersByKeywordAndMaterial() {
        WmsPageQuery query = query("T10001", "steel", "QUALIFIED", null, null, null, null, "RM-STEEL-01", null, null);

        PageResult<WmsReadModelRowVO> result = service.list("inventories", query);

        assertThat(result.total()).isEqualTo(1);
        assertThat(result.list().get(0).materialCode()).isEqualTo("RM-STEEL-01");
    }

    @Test
    void detailReturnsMdmReferences() {
        var detail = service.detail("inbound-orders", "INB-A-001", "T10001");

        assertThat(detail.header().sourceModule()).isEqualTo("SRM");
        assertThat(detail.references()).anyMatch(reference -> "supplier".equals(reference.referenceType()));
        assertThat(detail.attributes()).containsEntry("readOnly", "true");
        assertThat(detail.attributes()).containsEntry("repositoryMode", "PREVIEW_MEMORY_FALLBACK");
    }

    @Test
    void statusOptionsAreResourceSpecific() {
        assertThat(service.statusOptions("sns"))
            .extracting("statusCode")
            .contains("IN_STOCK", "SHIPPED", "LOCKED");
    }

    @Test
    void readModelsCoverStage64Resources() {
        assertThat(service.list("warehouses", query("T10001", null, null, null, null, null, null, null, null, null)).total()).isEqualTo(1);
        assertThat(service.list("areas", query("T10001", null, null, null, "WH-A-RAW", null, null, null, null, null)).total()).isEqualTo(1);
        assertThat(service.list("locations", query("T10001", null, null, null, "WH-A-RAW", "1", "1", null, null, null)).total()).isEqualTo(1);
        assertThat(service.list("inventory-transactions", query("T10001", null, "POSTED", null, null, null, null, "RM-STEEL-01", null, null)).total()).isEqualTo(1);
        assertThat(service.list("sns", query("T10001", null, "IN_STOCK", "2", null, null, null, null, null, null)).total()).isEqualTo(1);
        assertThat(service.list("inbound-orders", query("T10001", null, null, null, null, null, null, null, "SUP-ALPHA", null)).total()).isEqualTo(1);
        assertThat(service.list("outbound-orders", query("T10001", null, null, null, null, null, null, null, null, "CUS-BETA")).total()).isEqualTo(1);
    }

    @Test
    void detailIsTenantScoped() {
        var detail = service.detail("warehouses", "WH-A-RAW", "T10002");

        assertThat(detail.header().status()).isEqualTo("NOT_FOUND");
    }

    private static WmsPageQuery query(
        String tenantId,
        String keyword,
        String status,
        String warehouseId,
        String warehouseCode,
        String areaId,
        String locationId,
        String materialCode,
        String supplierCode,
        String customerCode
    ) {
        return new WmsPageQuery(
            tenantId,
            keyword,
            status,
            warehouseId,
            warehouseCode,
            areaId,
            locationId,
            materialCode,
            supplierCode,
            customerCode,
            null,
            null,
            1,
            10
        );
    }
}
