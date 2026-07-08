package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.domain.SrmSupplierAdmissionRecordEntity;
import com.supplychain.saas.module.srm.domain.SrmSupplierContactEntity;
import com.supplychain.saas.module.srm.domain.SrmSupplierUserEntity;
import com.supplychain.saas.module.srm.dto.SupplierQualificationDTO;
import com.supplychain.saas.module.srm.dto.SupplierQueryDTO;
import com.supplychain.saas.module.srm.dto.SupplierSaveDTO;
import com.supplychain.saas.module.srm.dto.SupplierUserBindDTO;
import com.supplychain.saas.module.srm.service.SrmSupplierService;
import com.supplychain.saas.module.srm.vo.SupplierVO;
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
@RequestMapping("/api/srm/suppliers")
public class SrmSupplierController {

    private final SrmSupplierService supplierService;

    public SrmSupplierController(SrmSupplierService supplierService) {
        this.supplierService = supplierService;
    }

    @GetMapping
    public ApiResult<PageResult<SupplierVO>> list(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String admissionStatus,
        @RequestParam(required = false) String qualificationStatus,
        @RequestParam(required = false) String riskLevel,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(supplierService.page(new SupplierQueryDTO(tenantId, userId, username, null, keyword, admissionStatus, qualificationStatus, riskLevel, supplierScoped(dataScope)), pageNum, pageSize));
    }

    @GetMapping("/{supplierId}")
    public ApiResult<SupplierVO> detail(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String supplierId
    ) {
        return ApiResult.ok(supplierService.detail(new SupplierQueryDTO(tenantId, userId, username, supplierId, null, null, null, null, supplierScoped(dataScope))));
    }

    @PostMapping
    public ApiResult<SupplierVO> create(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestBody SupplierSaveDTO request
    ) {
        return ApiResult.ok(supplierService.create(tenantId, username, request));
    }

    @PutMapping("/{supplierId}")
    public ApiResult<SupplierVO> update(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String supplierId,
        @RequestBody SupplierSaveDTO request
    ) {
        return ApiResult.ok(supplierService.update(tenantId, supplierId, username, request));
    }

    @PostMapping("/{supplierId}/submit-admission")
    public ApiResult<SupplierVO> submitAdmission(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String supplierId
    ) {
        return ApiResult.ok(supplierService.submitAdmission(tenantId, supplierId, username));
    }

    @PostMapping("/{supplierId}/approve")
    public ApiResult<SupplierVO> approve(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String supplierId
    ) {
        return ApiResult.ok(supplierService.approve(tenantId, supplierId, username));
    }

    @PostMapping("/{supplierId}/reject")
    public ApiResult<SupplierVO> reject(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String supplierId,
        @RequestBody(required = false) Map<String, String> request
    ) {
        String reason = request == null ? "准入审核驳回" : request.getOrDefault("reason", "准入审核驳回");
        return ApiResult.ok(supplierService.reject(tenantId, supplierId, username, reason));
    }

    @PostMapping("/{supplierId}/enable")
    public ApiResult<SupplierVO> enable(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String supplierId
    ) {
        return ApiResult.ok(supplierService.enable(tenantId, supplierId, username));
    }

    @PostMapping("/{supplierId}/disable")
    public ApiResult<SupplierVO> disable(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String supplierId
    ) {
        return ApiResult.ok(supplierService.disable(tenantId, supplierId, username));
    }

    @GetMapping("/{supplierId}/qualifications")
    public ApiResult<List<SupplierQualificationDTO>> qualifications(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String supplierId
    ) {
        return ApiResult.ok(supplierService.qualifications(tenantId, supplierId, userId, supplierScoped(dataScope)));
    }

    @PostMapping("/{supplierId}/qualifications")
    public ApiResult<SupplierQualificationDTO> addQualification(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String supplierId,
        @RequestBody SupplierQualificationDTO request
    ) {
        SupplierQualificationDTO normalized = new SupplierQualificationDTO(
            request.qualificationId(),
            supplierId,
            request.qualificationName(),
            request.qualificationStatus(),
            request.fileId(),
            request.fileName(),
            request.expireDate(),
            request.remark()
        );
        return ApiResult.ok(supplierService.addQualification(tenantId, username, userId, supplierScoped(dataScope), normalized));
    }

    @GetMapping("/{supplierId}/contacts")
    public ApiResult<List<SrmSupplierContactEntity>> contacts(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String supplierId
    ) {
        return ApiResult.ok(supplierService.contacts(tenantId, supplierId, userId, supplierScoped(dataScope)));
    }

    @PostMapping("/{supplierId}/contacts")
    public ApiResult<List<SrmSupplierContactEntity>> addContact(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String supplierId,
        @RequestBody SrmSupplierContactEntity request
    ) {
        return ApiResult.ok(supplierService.addContact(tenantId, supplierId, username, userId, supplierScoped(dataScope), request));
    }

    @GetMapping("/{supplierId}/users")
    public ApiResult<List<SrmSupplierUserEntity>> users(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String supplierId
    ) {
        return ApiResult.ok(supplierService.users(tenantId, supplierId, userId, supplierScoped(dataScope)));
    }

    @PostMapping("/{supplierId}/bind-user")
    public ApiResult<List<SrmSupplierUserEntity>> bindUser(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String supplierId,
        @RequestBody SupplierUserBindDTO request
    ) {
        SupplierUserBindDTO normalized = new SupplierUserBindDTO(supplierId, request.userId(), request.username(), request.status(), request.remark());
        return ApiResult.ok(supplierService.bindUser(tenantId, username, normalized));
    }

    @GetMapping("/{supplierId}/admission-records")
    public ApiResult<List<SrmSupplierAdmissionRecordEntity>> admissionRecords(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String supplierId
    ) {
        return ApiResult.ok(supplierService.admissionRecords(tenantId, supplierId, userId, supplierScoped(dataScope)));
    }

    private boolean supplierScoped(String dataScope) {
        return "SUPPLIER".equalsIgnoreCase(dataScope);
    }
}
