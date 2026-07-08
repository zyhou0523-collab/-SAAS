package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.dto.PurchaseOrderEventDTO;
import com.supplychain.saas.module.srm.service.SrmPurchaseOrderEventService;
import com.supplychain.saas.module.srm.vo.PurchaseOrderEventVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/srm")
public class SrmPurchaseOrderEventController {

    private final SrmPurchaseOrderEventService eventService;

    public SrmPurchaseOrderEventController(SrmPurchaseOrderEventService eventService) {
        this.eventService = eventService;
    }

    @PostMapping("/purchase-orders/{purchaseOrderId}/emit-event")
    public ApiResult<PurchaseOrderEventVO> emit(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String purchaseOrderId,
        @RequestBody(required = false) PurchaseOrderEventDTO request
    ) {
        PurchaseOrderEventDTO event = request == null
            ? new PurchaseOrderEventDTO("PurchaseOrderPublished", "INTEGRATION_CENTER", "通用采购订单事件", "")
            : request;
        return ApiResult.ok(eventService.emit(tenantId, purchaseOrderId, username, event));
    }

    @GetMapping("/purchase-orders/{purchaseOrderId}/events")
    public ApiResult<List<PurchaseOrderEventVO>> events(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @PathVariable String purchaseOrderId
    ) {
        return ApiResult.ok(eventService.list(tenantId, purchaseOrderId));
    }

    @GetMapping("/purchase-order-events/{purchaseOrderId}")
    public ApiResult<List<PurchaseOrderEventVO>> list(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @PathVariable String purchaseOrderId
    ) {
        return ApiResult.ok(eventService.list(tenantId, purchaseOrderId));
    }
}
