package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.DeliveryNoticeQueryDTO;
import com.supplychain.saas.module.srm.dto.DeliveryNoticeSaveDTO;
import com.supplychain.saas.module.srm.dto.DeliveryNoticeSubmitDTO;
import com.supplychain.saas.module.srm.vo.DeliverableOrderLineVO;
import com.supplychain.saas.module.srm.vo.DeliverableOrderVO;
import com.supplychain.saas.module.srm.vo.DeliveryNoticeVO;
import java.util.List;

public interface SrmDeliveryNoticeService {

    List<DeliveryNoticeVO> list(DeliveryNoticeQueryDTO query);

    DeliveryNoticeVO detail(DeliveryNoticeQueryDTO query);

    DeliveryNoticeVO create(String tenantId, String operator, DeliveryNoticeSaveDTO request);

    DeliveryNoticeVO update(String tenantId, String deliveryNoticeId, String operator, DeliveryNoticeSaveDTO request);

    DeliveryNoticeVO submit(String tenantId, String deliveryNoticeId, String operator, DeliveryNoticeSubmitDTO request);

    DeliveryNoticeVO cancel(String tenantId, String deliveryNoticeId, String operator);

    DeliveryNoticeVO close(String tenantId, String deliveryNoticeId, String operator);

    List<DeliverableOrderVO> deliverableOrders(DeliveryNoticeQueryDTO query);

    List<DeliverableOrderLineVO> deliverableLines(DeliveryNoticeQueryDTO query);
}
