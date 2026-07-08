package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.dto.DeliveryNoticeQueryDTO;
import com.supplychain.saas.module.srm.dto.DeliveryNoticeSaveDTO;
import com.supplychain.saas.module.srm.dto.DeliveryNoticeSubmitDTO;
import com.supplychain.saas.module.srm.service.SrmDeliveryNoticeService;
import com.supplychain.saas.module.srm.vo.DeliverableOrderLineVO;
import com.supplychain.saas.module.srm.vo.DeliverableOrderVO;
import com.supplychain.saas.module.srm.vo.DeliveryNoticeVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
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
@RequestMapping("/api/srm")
public class SrmDeliveryNoticeController {

    private final SrmDeliveryNoticeService deliveryNoticeService;

    public SrmDeliveryNoticeController(SrmDeliveryNoticeService deliveryNoticeService) {
        this.deliveryNoticeService = deliveryNoticeService;
    }

    @GetMapping("/delivery-notices")
    public ApiResult<PageResult<DeliveryNoticeVO>> list(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String deliveryStatus,
        @RequestParam(required = false) String supplierId,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(deliveryNoticeService.page(new DeliveryNoticeQueryDTO(tenantId, userId, username, null, keyword, deliveryStatus, null, supplierId, supplierScoped(dataScope)), pageNum, pageSize));
    }

    @GetMapping("/delivery-notices/{deliveryNoticeId}")
    public ApiResult<DeliveryNoticeVO> detail(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String deliveryNoticeId
    ) {
        return ApiResult.ok(deliveryNoticeService.detail(new DeliveryNoticeQueryDTO(tenantId, userId, username, deliveryNoticeId, null, null, null, null, supplierScoped(dataScope))));
    }

    @PostMapping("/delivery-notices")
    public ApiResult<DeliveryNoticeVO> create(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestBody DeliveryNoticeSaveDTO request
    ) {
        return ApiResult.ok(deliveryNoticeService.create(tenantId, username, request));
    }

    @PutMapping("/delivery-notices/{deliveryNoticeId}")
    public ApiResult<DeliveryNoticeVO> update(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String deliveryNoticeId,
        @RequestBody DeliveryNoticeSaveDTO request
    ) {
        return ApiResult.ok(deliveryNoticeService.update(tenantId, deliveryNoticeId, username, request));
    }

    @PostMapping("/delivery-notices/{deliveryNoticeId}/submit")
    public ApiResult<DeliveryNoticeVO> submit(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String deliveryNoticeId,
        @RequestBody(required = false) DeliveryNoticeSubmitDTO request
    ) {
        return ApiResult.ok(deliveryNoticeService.submit(tenantId, deliveryNoticeId, username, request));
    }

    @PostMapping("/delivery-notices/{deliveryNoticeId}/cancel")
    public ApiResult<DeliveryNoticeVO> cancel(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String deliveryNoticeId
    ) {
        return ApiResult.ok(deliveryNoticeService.cancel(tenantId, deliveryNoticeId, username));
    }

    @PostMapping("/delivery-notices/{deliveryNoticeId}/close")
    public ApiResult<DeliveryNoticeVO> close(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String deliveryNoticeId
    ) {
        return ApiResult.ok(deliveryNoticeService.close(tenantId, deliveryNoticeId, username));
    }

    @GetMapping("/purchase-orders/deliverable")
    public ApiResult<List<DeliverableOrderVO>> deliverableOrders(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @RequestParam(required = false) String purchaseOrderId
    ) {
        return ApiResult.ok(deliveryNoticeService.deliverableOrders(new DeliveryNoticeQueryDTO(tenantId, userId, username, null, null, null, purchaseOrderId, null, supplierScoped(dataScope))));
    }

    @GetMapping("/purchase-orders/{purchaseOrderId}/deliverable-lines")
    public ApiResult<List<DeliverableOrderLineVO>> deliverableLines(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String purchaseOrderId
    ) {
        return ApiResult.ok(deliveryNoticeService.deliverableLines(new DeliveryNoticeQueryDTO(tenantId, userId, username, null, null, null, purchaseOrderId, null, supplierScoped(dataScope))));
    }

    private boolean supplierScoped(String dataScope) {
        return "SUPPLIER".equalsIgnoreCase(dataScope);
    }
}
