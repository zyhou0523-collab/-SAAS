package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.dto.SupplierPortalQueryDTO;
import com.supplychain.saas.module.srm.service.SrmSupplierPortalService;
import com.supplychain.saas.module.srm.vo.SupplierPortalDashboardVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalDeliveryNoticeVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalFulfillmentResultVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalInquiryVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalInvoiceVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalOrderVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalProfileVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalQualificationVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalQuotationVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalReconciliationVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalTodoVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import com.supplychain.saas.platform.common.api.PageResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/srm/supplier-portal")
public class SrmSupplierPortalController {

    private final SrmSupplierPortalService supplierPortalService;

    public SrmSupplierPortalController(SrmSupplierPortalService supplierPortalService) {
        this.supplierPortalService = supplierPortalService;
    }

    @GetMapping("/dashboard")
    public ApiResult<SupplierPortalDashboardVO> dashboard(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username
    ) {
        return ApiResult.ok(supplierPortalService.dashboard(query(tenantId, userId, username, null, null, null, null)));
    }

    @GetMapping("/todos")
    public ApiResult<PageResult<SupplierPortalTodoVO>> todos(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(supplierPortalService.todos(query(tenantId, userId, username, null, null, pageNum, pageSize)));
    }

    @GetMapping("/inquiries")
    public ApiResult<PageResult<SupplierPortalInquiryVO>> inquiries(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String status,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(supplierPortalService.inquiries(query(tenantId, userId, username, keyword, status, pageNum, pageSize)));
    }

    @GetMapping("/quotations")
    public ApiResult<PageResult<SupplierPortalQuotationVO>> quotations(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) String status,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(supplierPortalService.quotations(query(tenantId, userId, username, null, status, pageNum, pageSize)));
    }

    @GetMapping("/purchase-orders")
    public ApiResult<PageResult<SupplierPortalOrderVO>> purchaseOrders(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String status,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(supplierPortalService.purchaseOrders(query(tenantId, userId, username, keyword, status, pageNum, pageSize)));
    }

    @GetMapping("/delivery-notices")
    public ApiResult<PageResult<SupplierPortalDeliveryNoticeVO>> deliveryNotices(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String status,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(supplierPortalService.deliveryNotices(query(tenantId, userId, username, keyword, status, pageNum, pageSize)));
    }

    @GetMapping("/fulfillment-results")
    public ApiResult<PageResult<SupplierPortalFulfillmentResultVO>> fulfillmentResults(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String status,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(supplierPortalService.fulfillmentResults(query(tenantId, userId, username, keyword, status, pageNum, pageSize)));
    }

    @GetMapping("/reconciliations")
    public ApiResult<PageResult<SupplierPortalReconciliationVO>> reconciliations(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String status,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(supplierPortalService.reconciliations(query(tenantId, userId, username, keyword, status, pageNum, pageSize)));
    }

    @GetMapping("/invoices")
    public ApiResult<PageResult<SupplierPortalInvoiceVO>> invoices(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String status,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(supplierPortalService.invoices(query(tenantId, userId, username, keyword, status, pageNum, pageSize)));
    }

    @GetMapping("/profile")
    public ApiResult<SupplierPortalProfileVO> profile(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username
    ) {
        return ApiResult.ok(supplierPortalService.profile(query(tenantId, userId, username, null, null, null, null)));
    }

    @GetMapping("/qualifications")
    public ApiResult<PageResult<SupplierPortalQualificationVO>> qualifications(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize
    ) {
        return ApiResult.ok(supplierPortalService.qualifications(query(tenantId, userId, username, null, null, pageNum, pageSize)));
    }

    private SupplierPortalQueryDTO query(String tenantId, String userId, String username, String keyword, String status, Integer pageNum, Integer pageSize) {
        return new SupplierPortalQueryDTO(tenantId, userId, username, keyword, status, pageNum, pageSize);
    }
}
