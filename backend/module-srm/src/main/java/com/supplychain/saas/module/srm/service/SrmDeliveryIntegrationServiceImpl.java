package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.DeliveryIntegrationEventDTO;
import com.supplychain.saas.module.srm.mapper.SrmDeliveryIntegrationLogMapper;
import com.supplychain.saas.module.srm.mapper.SrmDeliveryNoticeMapper;
import com.supplychain.saas.module.srm.vo.DeliveryIntegrationLogVO;
import com.supplychain.saas.module.srm.vo.DeliveryIntegrationResultVO;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class SrmDeliveryIntegrationServiceImpl implements SrmDeliveryIntegrationService {

    private final SrmDeliveryIntegrationLogMapper integrationLogMapper;
    private final SrmDeliveryNoticeMapper deliveryNoticeMapper;

    public SrmDeliveryIntegrationServiceImpl(
        SrmDeliveryIntegrationLogMapper integrationLogMapper,
        SrmDeliveryNoticeMapper deliveryNoticeMapper
    ) {
        this.integrationLogMapper = integrationLogMapper;
        this.deliveryNoticeMapper = deliveryNoticeMapper;
    }

    @Override
    public DeliveryIntegrationResultVO emitEvent(String tenantId, String userId, String operator, String deliveryNoticeId, DeliveryIntegrationEventDTO request) {
        String integrationStatus = Boolean.TRUE.equals(request == null ? Boolean.FALSE : request.forceFail()) ? "SYNC_FAILED" : "SYNCED";
        String deliveryStatus = "SYNC_FAILED".equals(integrationStatus) ? "EXTERNAL_RECEIVE_FAILED" : "SENT_EXTERNAL";
        integrationLogMapper.insertEventLog(tenantId, deliveryNoticeId, userId, operator, "DeliveryNoticeSubmitted", integrationStatus, request);
        deliveryNoticeMapper.updateStatus(tenantId, deliveryNoticeId, deliveryStatus, integrationStatus, operator);
        return new DeliveryIntegrationResultVO(deliveryNoticeId, "DeliveryNoticeSubmitted", integrationStatus, deliveryStatus, null);
    }

    @Override
    public List<DeliveryIntegrationLogVO> records(String tenantId, String deliveryNoticeId) {
        return integrationLogMapper.selectRecords(tenantId, deliveryNoticeId);
    }

    @Override
    public DeliveryIntegrationResultVO retry(String tenantId, String userId, String operator, String deliveryNoticeId) {
        integrationLogMapper.insertRetrySuccessLog(tenantId, deliveryNoticeId, userId, operator);
        deliveryNoticeMapper.updateStatus(tenantId, deliveryNoticeId, "SENT_EXTERNAL", "RETRY_SUCCESS", operator);
        return new DeliveryIntegrationResultVO(deliveryNoticeId, "DeliveryNoticeSubmitted", "RETRY_SUCCESS", "SENT_EXTERNAL", null);
    }
}
