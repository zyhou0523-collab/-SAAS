package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.dto.InvoiceQueryDTO;
import com.supplychain.saas.module.srm.dto.InvoiceSaveDTO;
import com.supplychain.saas.module.srm.service.SrmInvoiceService;
import com.supplychain.saas.module.srm.vo.InvoiceVO;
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
@RequestMapping("/api/srm/invoices")
public class SrmInvoiceController {

    private final SrmInvoiceService invoiceService;

    public SrmInvoiceController(SrmInvoiceService invoiceService) {
        this.invoiceService = invoiceService;
    }

    @GetMapping
    public ApiResult<PageResult<InvoiceVO>> list(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String invoiceStatus,
        @RequestParam(required = false) String supplierId,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(invoiceService.page(query(tenantId, userId, username, dataScope, null, keyword, invoiceStatus, supplierId), pageNum, pageSize));
    }

    @GetMapping("/{invoiceId}")
    public ApiResult<InvoiceVO> detail(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String invoiceId
    ) {
        return ApiResult.ok(invoiceService.detail(query(tenantId, userId, username, dataScope, invoiceId, null, null, null)));
    }

    @PostMapping
    public ApiResult<InvoiceVO> create(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestBody InvoiceSaveDTO request
    ) {
        return ApiResult.ok(invoiceService.create(tenantId, username, request));
    }

    @PutMapping("/{invoiceId}")
    public ApiResult<InvoiceVO> update(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String invoiceId,
        @RequestBody InvoiceSaveDTO request
    ) {
        return ApiResult.ok(invoiceService.update(tenantId, invoiceId, username, request));
    }

    @PostMapping("/{invoiceId}/void")
    public ApiResult<InvoiceVO> voidInvoice(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String invoiceId
    ) {
        return ApiResult.ok(invoiceService.voidInvoice(tenantId, invoiceId, username));
    }

    private InvoiceQueryDTO query(String tenantId, String userId, String username, String dataScope, String invoiceId, String keyword, String status, String supplierId) {
        return new InvoiceQueryDTO(tenantId, userId, username, invoiceId, keyword, status, supplierId, supplierScoped(dataScope));
    }

    private boolean supplierScoped(String dataScope) {
        return "SUPPLIER".equalsIgnoreCase(dataScope);
    }
}
