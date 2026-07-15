package com.supplychain.saas.module.wms.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.supplychain.saas.module.wms.query.WmsPageQuery;
import com.supplychain.saas.module.wms.vo.WmsReadModelRowVO;
import com.supplychain.saas.platform.common.api.PageResult;
import org.junit.jupiter.api.Test;

class WmsReadModelServiceImplTest {

    private final WmsMdmReferenceFacade mdmReferenceFacade = new WmsMdmReferenceFacadeImpl();
    private final WmsReadModelService service = new WmsReadModelServiceImpl(mdmReferenceFacade);

    @Test
    void listFiltersByTenantAndWarehouse() {
        WmsPageQuery query = new WmsPageQuery("T10001", null, null, "WH-A-RAW", null, null, null, 1, 10);

        PageResult<WmsReadModelRowVO> result = service.list("inventories", query);

        assertThat(result.total()).isEqualTo(1);
        assertThat(result.list()).allMatch(row -> "T10001".equals(row.tenantId()));
        assertThat(result.list().get(0).warehouseCode()).isEqualTo("WH-A-RAW");
    }

    @Test
    void listFiltersByKeywordAndMaterial() {
        WmsPageQuery query = new WmsPageQuery("T10001", "steel", "QUALIFIED", null, "RM-STEEL-01", null, null, 1, 10);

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
    }

    @Test
    void statusOptionsAreResourceSpecific() {
        assertThat(service.statusOptions("sns"))
            .extracting("statusCode")
            .contains("IN_STOCK", "SHIPPED", "LOCKED");
    }
}
