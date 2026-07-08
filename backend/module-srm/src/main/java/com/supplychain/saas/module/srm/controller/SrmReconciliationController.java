package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.dto.ReconciliationQueryDTO;
import com.supplychain.saas.module.srm.dto.ReconciliationSaveDTO;
import com.supplychain.saas.module.srm.service.SrmReconciliationService;
import com.supplychain.saas.module.srm.vo.ReconciliationVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/srm/reconciliations")
public class SrmReconciliationController {

    private final SrmReconciliationService reconciliationService;

    public SrmReconciliationController(SrmReconciliationService reconciliationService) {
        this.reconciliationService = reconciliationService;
    }

    @GetMapping
    public ApiResult<PageResult<ReconciliationVO>> list(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String reconciliationStatus,
        @RequestParam(required = false) String supplierId,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(reconciliationService.page(query(tenantId, userId, username, dataScope, null, keyword, reconciliationStatus, supplierId), pageNum, pageSize));
    }

    @GetMapping("/{reconciliationId}")
    public ApiResult<ReconciliationVO> detail(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String reconciliationId
    ) {
        return ApiResult.ok(reconciliationService.detail(query(tenantId, userId, username, dataScope, reconciliationId, null, null, null)));
    }

    @PostMapping
    public ApiResult<ReconciliationVO> create(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestBody ReconciliationSaveDTO request
    ) {
        return ApiResult.ok(reconciliationService.create(tenantId, username, request));
    }

    @PostMapping("/{reconciliationId}/submit")
    public ApiResult<ReconciliationVO> submit(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String reconciliationId
    ) {
        return ApiResult.ok(reconciliationService.submit(tenantId, reconciliationId, username));
    }

    @PostMapping("/{reconciliationId}/supplier-confirm")
    public ApiResult<ReconciliationVO> supplierConfirm(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String reconciliationId,
        @RequestBody(required = false) Map<String, String> body
    ) {
        return ApiResult.ok(reconciliationService.supplierConfirm(tenantId, reconciliationId, username, body == null ? "供应商确认对账" : body.getOrDefault("confirmRemark", "供应商确认对账")));
    }

    @PostMapping("/{reconciliationId}/reject")
    public ApiResult<ReconciliationVO> reject(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String reconciliationId,
        @RequestBody(required = false) Map<String, String> body
    ) {
        return ApiResult.ok(reconciliationService.reject(tenantId, reconciliationId, username, body == null ? "供应商驳回对账" : body.getOrDefault("rejectReason", "供应商驳回对账")));
    }

    @PostMapping("/{reconciliationId}/close")
    public ApiResult<ReconciliationVO> close(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String reconciliationId
    ) {
        return ApiResult.ok(reconciliationService.close(tenantId, reconciliationId, username));
    }

    private ReconciliationQueryDTO query(String tenantId, String userId, String username, String dataScope, String reconciliationId, String keyword, String status, String supplierId) {
        return new ReconciliationQueryDTO(tenantId, userId, username, reconciliationId, keyword, status, supplierId, supplierScoped(dataScope));
    }

    private boolean supplierScoped(String dataScope) {
        return "SUPPLIER".equalsIgnoreCase(dataScope);
    }
}
