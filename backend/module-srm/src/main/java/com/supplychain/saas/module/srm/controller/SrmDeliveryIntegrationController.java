package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.dto.DeliveryIntegrationEventDTO;
import com.supplychain.saas.module.srm.service.SrmDeliveryIntegrationService;
import com.supplychain.saas.module.srm.vo.DeliveryIntegrationLogVO;
import com.supplychain.saas.module.srm.vo.DeliveryIntegrationResultVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/srm")
public class SrmDeliveryIntegrationController {

    private final SrmDeliveryIntegrationService deliveryIntegrationService;

    public SrmDeliveryIntegrationController(SrmDeliveryIntegrationService deliveryIntegrationService) {
        this.deliveryIntegrationService = deliveryIntegrationService;
    }

    @PostMapping("/delivery-notices/{deliveryNoticeId}/emit-event")
    public ApiResult<DeliveryIntegrationResultVO> emitEvent(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String deliveryNoticeId,
        @RequestBody(required = false) DeliveryIntegrationEventDTO request
    ) {
        return ApiResult.ok(deliveryIntegrationService.emitEvent(tenantId, userId, username, deliveryNoticeId, request));
    }

    @GetMapping("/delivery-notices/{deliveryNoticeId}/integration-records")
    public ApiResult<List<DeliveryIntegrationLogVO>> records(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @PathVariable String deliveryNoticeId
    ) {
        return ApiResult.ok(deliveryIntegrationService.records(tenantId, deliveryNoticeId));
    }

    @PostMapping("/delivery-notices/{deliveryNoticeId}/retry-integration")
    public ApiResult<DeliveryIntegrationResultVO> retry(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String deliveryNoticeId
    ) {
        return ApiResult.ok(deliveryIntegrationService.retry(tenantId, userId, username, deliveryNoticeId));
    }

    @GetMapping("/delivery-integration/{deliveryNoticeId}/records")
    public ApiResult<List<DeliveryIntegrationLogVO>> recordsAlias(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @PathVariable String deliveryNoticeId
    ) {
        return ApiResult.ok(deliveryIntegrationService.records(tenantId, deliveryNoticeId));
    }
}
