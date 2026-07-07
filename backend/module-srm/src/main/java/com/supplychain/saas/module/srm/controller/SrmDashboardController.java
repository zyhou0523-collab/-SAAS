package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.dto.DashboardQueryDTO;
import com.supplychain.saas.module.srm.service.SrmDashboardService;
import com.supplychain.saas.module.srm.vo.DashboardAlertVO;
import com.supplychain.saas.module.srm.vo.DashboardRecentDeliveryVO;
import com.supplychain.saas.module.srm.vo.DashboardRecentOrderVO;
import com.supplychain.saas.module.srm.vo.DashboardStatusVO;
import com.supplychain.saas.module.srm.vo.DashboardSummaryVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/srm/dashboard")
public class SrmDashboardController {

    private final SrmDashboardService dashboardService;

    public SrmDashboardController(SrmDashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/summary")
    public ApiResult<DashboardSummaryVO> summary(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) String supplierId
    ) {
        return ApiResult.ok(dashboardService.summary(new DashboardQueryDTO(tenantId, userId, username, supplierId)));
    }

    @GetMapping("/order-status")
    public ApiResult<List<DashboardStatusVO>> orderStatus(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) String supplierId
    ) {
        return ApiResult.ok(dashboardService.orderStatus(new DashboardQueryDTO(tenantId, userId, username, supplierId)));
    }

    @GetMapping("/delivery-status")
    public ApiResult<List<DashboardStatusVO>> deliveryStatus(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) String supplierId
    ) {
        return ApiResult.ok(dashboardService.deliveryStatus(new DashboardQueryDTO(tenantId, userId, username, supplierId)));
    }

    @GetMapping("/recent-orders")
    public ApiResult<List<DashboardRecentOrderVO>> recentOrders(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) String supplierId
    ) {
        return ApiResult.ok(dashboardService.recentOrders(new DashboardQueryDTO(tenantId, userId, username, supplierId)));
    }

    @GetMapping("/recent-deliveries")
    public ApiResult<List<DashboardRecentDeliveryVO>> recentDeliveries(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) String supplierId
    ) {
        return ApiResult.ok(dashboardService.recentDeliveries(new DashboardQueryDTO(tenantId, userId, username, supplierId)));
    }

    @GetMapping("/alerts")
    public ApiResult<List<DashboardAlertVO>> alerts(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestParam(required = false) String supplierId
    ) {
        return ApiResult.ok(dashboardService.alerts(new DashboardQueryDTO(tenantId, userId, username, supplierId)));
    }
}
