package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.dto.OrderConfirmDTO;
import com.supplychain.saas.module.srm.dto.PurchaseOrderQueryDTO;
import com.supplychain.saas.module.srm.service.SrmOrderConfirmService;
import com.supplychain.saas.module.srm.vo.OrderConfirmVO;
import com.supplychain.saas.module.srm.vo.PurchaseOrderVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/srm")
public class SrmOrderConfirmController {

    private final SrmOrderConfirmService confirmService;

    public SrmOrderConfirmController(SrmOrderConfirmService confirmService) {
        this.confirmService = confirmService;
    }

    @GetMapping("/order-confirms")
    public ApiResult<PageResult<OrderConfirmVO>> list(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @RequestParam(required = false) String confirmStatus,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(confirmService.page(new PurchaseOrderQueryDTO(tenantId, userId, username, null, null, confirmStatus, null, supplierScoped(dataScope)), pageNum, pageSize));
    }

    @GetMapping("/order-confirms/{confirmId}")
    public ApiResult<OrderConfirmVO> detail(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String confirmId
    ) {
        return ApiResult.ok(confirmService.detail(new PurchaseOrderQueryDTO(tenantId, userId, username, null, null, null, null, supplierScoped(dataScope)), confirmId));
    }

    @PostMapping("/purchase-orders/{purchaseOrderId}/confirm")
    public ApiResult<PurchaseOrderVO> confirm(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String purchaseOrderId,
        @RequestBody(required = false) OrderConfirmDTO request
    ) {
        return ApiResult.ok(confirmService.confirm(tenantId, purchaseOrderId, userId, username, supplierScoped(dataScope), request));
    }

    @PostMapping("/purchase-orders/{purchaseOrderId}/reject")
    public ApiResult<PurchaseOrderVO> reject(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String purchaseOrderId,
        @RequestBody(required = false) OrderConfirmDTO request
    ) {
        return ApiResult.ok(confirmService.reject(tenantId, purchaseOrderId, userId, username, supplierScoped(dataScope), request));
    }

    @GetMapping("/purchase-orders/{purchaseOrderId}/confirm-records")
    public ApiResult<List<OrderConfirmVO>> records(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String purchaseOrderId
    ) {
        return ApiResult.ok(confirmService.records(tenantId, purchaseOrderId, userId, supplierScoped(dataScope)));
    }

    private boolean supplierScoped(String dataScope) {
        return "SUPPLIER".equalsIgnoreCase(dataScope);
    }
}
