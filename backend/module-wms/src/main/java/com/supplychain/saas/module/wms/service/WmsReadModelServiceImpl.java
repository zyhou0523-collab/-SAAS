package com.supplychain.saas.module.wms.service;

import com.supplychain.saas.module.wms.query.WmsPageQuery;
import com.supplychain.saas.module.wms.repository.WmsPreviewReadModelRepository;
import com.supplychain.saas.module.wms.repository.WmsReadModelRepository;
import com.supplychain.saas.module.wms.vo.WmsReadModelDetailVO;
import com.supplychain.saas.module.wms.vo.WmsReadModelRowVO;
import com.supplychain.saas.module.wms.vo.WmsStatusOptionVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class WmsReadModelServiceImpl implements WmsReadModelService {

    private final WmsMdmReferenceFacade mdmReferenceFacade;
    private final WmsReadModelRepository readModelRepository;

    public WmsReadModelServiceImpl(WmsMdmReferenceFacade mdmReferenceFacade, WmsReadModelRepository readModelRepository) {
        this.mdmReferenceFacade = mdmReferenceFacade;
        this.readModelRepository = readModelRepository;
    }

    @Override
    public PageResult<WmsReadModelRowVO> list(String resource, WmsPageQuery query) {
        return readModelRepository.list(resource, query);
    }

    @Override
    public WmsReadModelDetailVO detail(String resource, String id, String tenantId) {
        WmsReadModelRowVO header = readModelRepository.detail(resource, id, tenantId)
            .orElse(empty(resource, id, tenantId));
        return new WmsReadModelDetailVO(
            header,
            List.of(),
            mdmReferenceFacade.referencesFor(resource, tenantId),
            Map.of(
                "stage", "6.4",
                "readOnly", "true",
                "tenantIsolation", "tenant_id",
                "businessMutation", "disabled",
                "repositoryMode", readModelRepository.mode()
            )
        );
    }

    @Override
    public List<WmsStatusOptionVO> statusOptions(String resource) {
        return switch (resource) {
            case "warehouses", "areas", "locations" -> List.of(status(resource, "ENABLED", "Enabled"), status(resource, "DISABLED", "Disabled"));
            case "inventories" -> List.of(status(resource, "QUALIFIED", "Qualified"), status(resource, "FROZEN", "Frozen"), status(resource, "BLOCKED", "Blocked"));
            case "inventory-transactions" -> List.of(status(resource, "POSTED", "Posted"), status(resource, "REVERSED", "Reversed"));
            case "sns" -> List.of(status(resource, "IN_STOCK", "In stock"), status(resource, "SHIPPED", "Shipped"), status(resource, "LOCKED", "Locked"));
            case "inbound-orders", "outbound-orders" -> List.of(status(resource, "CREATED", "Created"), status(resource, "RELEASED", "Released"), status(resource, "CLOSED", "Closed"));
            default -> List.of(status(resource, "RESERVED", "Reserved"));
        };
    }

    private static WmsReadModelRowVO empty(String resource, String id, String tenantId) {
        return WmsPreviewReadModelRepository.row(resource, id, id, "No read model row found", tenantId, "NOT_FOUND", null, null, null, null, null, null, null, null,
            null, null, null, null, null, null, null, null, null, "N/A", Map.of(), "No data found for this tenant/resource/id.");
    }

    private static WmsStatusOptionVO status(String resource, String code, String name) {
        return new WmsStatusOptionVO(resource, code, name, "Stage 6.4 read-model status option.");
    }
}
