package com.supplychain.saas.module.wms.service;

import com.supplychain.saas.module.wms.constant.WmsConstants;
import com.supplychain.saas.module.wms.convert.WmsContractAssembler;
import com.supplychain.saas.module.wms.query.WmsPageQuery;
import com.supplychain.saas.module.wms.vo.WmsActionResultVO;
import com.supplychain.saas.module.wms.vo.WmsContractItemVO;
import com.supplychain.saas.module.wms.vo.WmsDashboardSummaryVO;
import com.supplychain.saas.module.wms.vo.WmsFeaturePermissionVO;
import com.supplychain.saas.module.wms.vo.WmsModuleLicenseVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.time.LocalDate;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class WmsContractServiceImpl implements WmsContractService {

    private static final List<String> STANDARD_ACTIONS = List.of("list", "detail", "create", "update", "enable", "disable", "close", "cancel", "export", "import");
    private static final List<String> OPERATION_ACTIONS = List.of("list", "detail", "confirm", "cancel", "close", "export");

    @Override
    public WmsDashboardSummaryVO dashboardSummary(String tenantId) {
        return new WmsDashboardSummaryVO(
            tenantId,
            WmsConstants.MODULE_CODE,
            WmsConstants.STAGE,
            0,
            0,
            0,
            0,
            List.of(
                "SRM owns supplier collaboration and delivery notice source documents.",
                "WMS owns warehouse execution, inventory balances, SN trace and mobile operations.",
                "Stage 6.2 exposes contracts only; inventory transactions are not implemented."
            )
        );
    }

    @Override
    public PageResult<WmsContractItemVO> list(String resource, String resourceName, WmsPageQuery query) {
        List<String> actions = switch (resource) {
            case "inbound-orders", "outbound-orders", "stocktakes", "transfers" -> STANDARD_ACTIONS;
            case "receipts", "allocations", "pick-tasks", "shipments" -> OPERATION_ACTIONS;
            default -> List.of("list", "detail");
        };
        List<WmsContractItemVO> rows = List.of(WmsContractAssembler.resource(
            resource,
            resourceName,
            WmsConstants.API_PREFIX + "/" + resource,
            actions,
            query.tenantId()
        ));
        return PageResult.of(rows, rows.size(), query.pageNum(), query.pageSize());
    }

    @Override
    public WmsContractItemVO detail(String resource, String resourceName, String id, String tenantId) {
        return new WmsContractItemVO(
            resource,
            resourceName,
            WmsConstants.API_PREFIX + "/" + resource + "/" + id,
            List.of("detail"),
            tenantId,
            "TODO",
            "Detail contract reserved for " + resource + " id=" + id + "."
        );
    }

    @Override
    public WmsActionResultVO action(String resource, String action) {
        return new WmsActionResultVO(
            resource,
            action,
            "RESERVED",
            "Stage 6.2 reserves this WMS action contract without mutating inventory or business documents."
        );
    }

    @Override
    public WmsModuleLicenseVO moduleLicense(String tenantId) {
        boolean enabled = tenantId != null && !tenantId.isBlank() && !"T10002".equalsIgnoreCase(tenantId);
        return new WmsModuleLicenseVO(
            tenantId,
            WmsConstants.MODULE_CODE,
            WmsConstants.MODULE_NAME,
            enabled,
            LocalDate.of(2027, 7, 6),
            enabled ? "WMS module enabled for Stage 6.2 skeleton validation." : "WMS module is not enabled for this tenant.",
            features(tenantId)
        );
    }

    @Override
    public List<WmsFeaturePermissionVO> features(String tenantId) {
        boolean enabled = tenantId != null && !tenantId.isBlank() && !"T10002".equalsIgnoreCase(tenantId);
        return List.of(
            feature("WAREHOUSE_MASTER", "Warehouse, area and location skeleton", "BASIC", enabled),
            feature("INBOUND_EXECUTION", "Inbound order, receipt and SN collection contracts", "PRO", enabled),
            feature("OUTBOUND_EXECUTION", "Outbound allocation, picking and shipment contracts", "PRO", enabled),
            feature("INVENTORY_TRACE", "Inventory balance, transaction and SN trace contracts", "PRO", enabled),
            feature("MOBILE_OPERATION", "Mobile scan receive, pick, ship and inventory query contracts", "FLAGSHIP", enabled)
        );
    }

    private WmsFeaturePermissionVO feature(String code, String name, String tier, boolean enabled) {
        return new WmsFeaturePermissionVO(code, name, tier, enabled, "Contract only in Stage 6.2", "Business implementation starts after Stage 6.3 approval.");
    }
}
