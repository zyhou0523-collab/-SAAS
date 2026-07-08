package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.dto.FulfillmentExternalCallbackDTO;
import com.supplychain.saas.module.srm.dto.FulfillmentResultQueryDTO;
import com.supplychain.saas.module.srm.dto.FulfillmentResultSaveDTO;
import com.supplychain.saas.module.srm.service.SrmFulfillmentResultService;
import com.supplychain.saas.module.srm.vo.FulfillmentResultVO;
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
@RequestMapping("/api/srm/fulfillment-results")
public class SrmFulfillmentResultController {

    private final SrmFulfillmentResultService fulfillmentResultService;

    public SrmFulfillmentResultController(SrmFulfillmentResultService fulfillmentResultService) {
        this.fulfillmentResultService = fulfillmentResultService;
    }

    @GetMapping
    public ApiResult<PageResult<FulfillmentResultVO>> list(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String fulfillmentStatus,
        @RequestParam(required = false) String fulfillmentSource,
        @RequestParam(required = false) String supplierId,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(fulfillmentResultService.page(query(tenantId, userId, username, dataScope, null, keyword, fulfillmentStatus, fulfillmentSource, supplierId, null, null), pageNum, pageSize));
    }

    @GetMapping("/{fulfillmentResultId}")
    public ApiResult<FulfillmentResultVO> detail(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String fulfillmentResultId
    ) {
        return ApiResult.ok(fulfillmentResultService.detail(query(tenantId, userId, username, dataScope, fulfillmentResultId, null, null, null, null, null, null)));
    }

    @PostMapping
    public ApiResult<FulfillmentResultVO> create(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestBody FulfillmentResultSaveDTO request
    ) {
        return ApiResult.ok(fulfillmentResultService.create(tenantId, username, request));
    }

    @PostMapping("/mock-external-callback")
    public ApiResult<FulfillmentResultVO> mockExternalCallback(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestBody FulfillmentExternalCallbackDTO request
    ) {
        return ApiResult.ok(fulfillmentResultService.externalCallback(tenantId, username, request));
    }

    @PostMapping("/external-callback")
    public ApiResult<FulfillmentResultVO> externalCallback(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestBody FulfillmentExternalCallbackDTO request
    ) {
        return ApiResult.ok(fulfillmentResultService.externalCallback(tenantId, username, request));
    }

    @GetMapping("/exceptions")
    public ApiResult<List<FulfillmentResultVO>> exceptions(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @RequestParam(required = false) String keyword
    ) {
        return ApiResult.ok(fulfillmentResultService.exceptions(query(tenantId, userId, username, dataScope, null, keyword, null, null, null, null, null)));
    }

    private FulfillmentResultQueryDTO query(
        String tenantId,
        String userId,
        String username,
        String dataScope,
        String fulfillmentResultId,
        String keyword,
        String fulfillmentStatus,
        String fulfillmentSource,
        String supplierId,
        String deliveryNoticeId,
        String purchaseOrderId
    ) {
        return new FulfillmentResultQueryDTO(tenantId, userId, username, fulfillmentResultId, keyword, fulfillmentStatus, fulfillmentSource, supplierId, deliveryNoticeId, purchaseOrderId, supplierScoped(dataScope));
    }

    private boolean supplierScoped(String dataScope) {
        return "SUPPLIER".equalsIgnoreCase(dataScope);
    }
}
