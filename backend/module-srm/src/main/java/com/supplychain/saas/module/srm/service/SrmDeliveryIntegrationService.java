package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.DeliveryIntegrationEventDTO;
import com.supplychain.saas.module.srm.vo.DeliveryIntegrationLogVO;
import com.supplychain.saas.module.srm.vo.DeliveryIntegrationResultVO;
import java.util.List;

public interface SrmDeliveryIntegrationService {

    DeliveryIntegrationResultVO emitEvent(String tenantId, String userId, String operator, String deliveryNoticeId, DeliveryIntegrationEventDTO request);

    List<DeliveryIntegrationLogVO> records(String tenantId, String deliveryNoticeId);

    DeliveryIntegrationResultVO retry(String tenantId, String userId, String operator, String deliveryNoticeId);
}
