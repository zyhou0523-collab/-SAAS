package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.dto.InquiryPublishDTO;
import com.supplychain.saas.module.srm.dto.InquiryQueryDTO;
import com.supplychain.saas.module.srm.dto.InquirySaveDTO;
import com.supplychain.saas.module.srm.service.SrmInquiryService;
import com.supplychain.saas.module.srm.vo.InquiryVO;
import com.supplychain.saas.module.srm.vo.SupplierVO;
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
@RequestMapping("/api/srm/inquiries")
public class SrmInquiryController {

    private final SrmInquiryService inquiryService;

    public SrmInquiryController(SrmInquiryService inquiryService) {
        this.inquiryService = inquiryService;
    }

    @GetMapping
    public ApiResult<PageResult<InquiryVO>> list(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String inquiryStatus,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(inquiryService.page(new InquiryQueryDTO(tenantId, userId, username, null, keyword, inquiryStatus, supplierScoped(dataScope)), pageNum, pageSize));
    }

    @GetMapping("/{inquiryId}")
    public ApiResult<InquiryVO> detail(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String inquiryId
    ) {
        return ApiResult.ok(inquiryService.detail(new InquiryQueryDTO(tenantId, userId, username, inquiryId, null, null, supplierScoped(dataScope))));
    }

    @PostMapping
    public ApiResult<InquiryVO> create(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestBody InquirySaveDTO request
    ) {
        return ApiResult.ok(inquiryService.create(tenantId, username, request));
    }

    @PutMapping("/{inquiryId}")
    public ApiResult<InquiryVO> update(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String inquiryId,
        @RequestBody InquirySaveDTO request
    ) {
        return ApiResult.ok(inquiryService.update(tenantId, inquiryId, username, request));
    }

    @PostMapping("/{inquiryId}/publish")
    public ApiResult<InquiryVO> publish(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String inquiryId,
        @RequestBody(required = false) InquiryPublishDTO request
    ) {
        return ApiResult.ok(inquiryService.publish(tenantId, inquiryId, username, request));
    }

    @PostMapping("/{inquiryId}/close")
    public ApiResult<InquiryVO> close(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String inquiryId
    ) {
        return ApiResult.ok(inquiryService.close(tenantId, inquiryId, username));
    }

    @PostMapping("/{inquiryId}/cancel")
    public ApiResult<InquiryVO> cancel(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String inquiryId
    ) {
        return ApiResult.ok(inquiryService.cancel(tenantId, inquiryId, username));
    }

    @GetMapping("/{inquiryId}/suppliers")
    public ApiResult<List<SupplierVO>> suppliers(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String inquiryId
    ) {
        return ApiResult.ok(inquiryService.suppliers(new InquiryQueryDTO(tenantId, userId, username, inquiryId, null, null, supplierScoped(dataScope))));
    }

    private boolean supplierScoped(String dataScope) {
        return "SUPPLIER".equalsIgnoreCase(dataScope);
    }
}
