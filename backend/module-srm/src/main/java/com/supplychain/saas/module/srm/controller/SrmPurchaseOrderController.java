package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.dto.PurchaseOrderPublishDTO;
import com.supplychain.saas.module.srm.dto.PurchaseOrderQueryDTO;
import com.supplychain.saas.module.srm.dto.PurchaseOrderSaveDTO;
import com.supplychain.saas.module.srm.service.SrmPurchaseOrderService;
import com.supplychain.saas.module.srm.vo.PurchaseOrderEventVO;
import com.supplychain.saas.module.srm.vo.PurchaseOrderVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/srm/purchase-orders")
public class SrmPurchaseOrderController {

    private final SrmPurchaseOrderService purchaseOrderService;

    public SrmPurchaseOrderController(SrmPurchaseOrderService purchaseOrderService) {
        this.purchaseOrderService = purchaseOrderService;
    }

    @GetMapping
    public ApiResult<PageResult<PurchaseOrderVO>> list(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String poStatus,
        @RequestParam(required = false) String supplierId,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(purchaseOrderService.page(new PurchaseOrderQueryDTO(tenantId, userId, username, null, keyword, poStatus, supplierId, supplierScoped(dataScope)), pageNum, pageSize));
    }

    @GetMapping("/{purchaseOrderId}")
    public ApiResult<PurchaseOrderVO> detail(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String purchaseOrderId
    ) {
        return ApiResult.ok(purchaseOrderService.detail(new PurchaseOrderQueryDTO(tenantId, userId, username, purchaseOrderId, null, null, null, supplierScoped(dataScope))));
    }

    @PostMapping
    public ApiResult<PurchaseOrderVO> create(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestBody PurchaseOrderSaveDTO request
    ) {
        return ApiResult.ok(purchaseOrderService.create(tenantId, username, request));
    }

    @PutMapping("/{purchaseOrderId}")
    public ApiResult<PurchaseOrderVO> update(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String purchaseOrderId,
        @RequestBody PurchaseOrderSaveDTO request
    ) {
        return ApiResult.ok(purchaseOrderService.update(tenantId, purchaseOrderId, username, request));
    }

    @PostMapping("/{purchaseOrderId}/publish")
    public ApiResult<PurchaseOrderVO> publish(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String purchaseOrderId,
        @RequestBody(required = false) PurchaseOrderPublishDTO request
    ) {
        return ApiResult.ok(purchaseOrderService.publish(tenantId, purchaseOrderId, username, request));
    }

    @PostMapping("/{purchaseOrderId}/cancel")
    public ApiResult<PurchaseOrderVO> cancel(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String purchaseOrderId
    ) {
        return ApiResult.ok(purchaseOrderService.cancel(tenantId, purchaseOrderId, username));
    }

    @PostMapping("/{purchaseOrderId}/close")
    public ApiResult<PurchaseOrderVO> close(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String purchaseOrderId
    ) {
        return ApiResult.ok(purchaseOrderService.close(tenantId, purchaseOrderId, username));
    }

    @GetMapping("/{purchaseOrderId}/source")
    public ApiResult<Map<String, Object>> source(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @PathVariable String purchaseOrderId
    ) {
        return ApiResult.ok(purchaseOrderService.sourceTrace(tenantId, purchaseOrderId));
    }

    @GetMapping("/{purchaseOrderId}/integration-records")
    public ApiResult<List<PurchaseOrderEventVO>> integrationRecords(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @PathVariable String purchaseOrderId
    ) {
        return ApiResult.ok(purchaseOrderService.integrationRecords(tenantId, purchaseOrderId));
    }

    private boolean supplierScoped(String dataScope) {
        return "SUPPLIER".equalsIgnoreCase(dataScope);
    }
}
