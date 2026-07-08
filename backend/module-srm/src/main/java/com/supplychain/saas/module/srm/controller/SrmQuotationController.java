package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.dto.QuotationQueryDTO;
import com.supplychain.saas.module.srm.dto.QuotationSaveDTO;
import com.supplychain.saas.module.srm.dto.QuotationSubmitDTO;
import com.supplychain.saas.module.srm.service.SrmQuotationService;
import com.supplychain.saas.module.srm.vo.QuotationVO;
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
@RequestMapping("/api/srm/quotations")
public class SrmQuotationController {

    private final SrmQuotationService quotationService;

    public SrmQuotationController(SrmQuotationService quotationService) {
        this.quotationService = quotationService;
    }

    @GetMapping
    public ApiResult<PageResult<QuotationVO>> list(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @RequestParam(required = false) String inquiryId,
        @RequestParam(required = false) String supplierId,
        @RequestParam(required = false) String quotationStatus,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(quotationService.page(new QuotationQueryDTO(tenantId, userId, username, null, inquiryId, supplierId, quotationStatus, supplierScoped(dataScope)), pageNum, pageSize));
    }

    @GetMapping("/{quotationId}")
    public ApiResult<QuotationVO> detail(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String quotationId
    ) {
        return ApiResult.ok(quotationService.detail(new QuotationQueryDTO(tenantId, userId, username, quotationId, null, null, null, supplierScoped(dataScope))));
    }

    @PostMapping
    public ApiResult<QuotationVO> create(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestBody QuotationSaveDTO request
    ) {
        return ApiResult.ok(quotationService.create(tenantId, username, request));
    }

    @PutMapping("/{quotationId}")
    public ApiResult<QuotationVO> update(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String quotationId,
        @RequestBody QuotationSaveDTO request
    ) {
        return ApiResult.ok(quotationService.update(tenantId, quotationId, username, request));
    }

    @PostMapping("/{quotationId}/submit")
    public ApiResult<QuotationVO> submit(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String quotationId,
        @RequestBody(required = false) QuotationSubmitDTO request
    ) {
        return ApiResult.ok(quotationService.submit(tenantId, quotationId, username, request));
    }

    @PostMapping("/{quotationId}/withdraw")
    public ApiResult<QuotationVO> withdraw(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String quotationId
    ) {
        return ApiResult.ok(quotationService.withdraw(tenantId, quotationId, username));
    }

    private boolean supplierScoped(String dataScope) {
        return "SUPPLIER".equalsIgnoreCase(dataScope);
    }
}
