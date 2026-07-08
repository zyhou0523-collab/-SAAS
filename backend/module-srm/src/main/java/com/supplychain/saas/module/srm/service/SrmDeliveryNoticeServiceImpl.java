package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.DeliveryNoticeQueryDTO;
import com.supplychain.saas.module.srm.dto.DeliveryNoticeSaveDTO;
import com.supplychain.saas.module.srm.dto.DeliveryNoticeSubmitDTO;
import com.supplychain.saas.module.srm.mapper.SrmDeliveryNoticeLineMapper;
import com.supplychain.saas.module.srm.mapper.SrmDeliveryNoticeMapper;
import com.supplychain.saas.module.srm.vo.DeliverableOrderLineVO;
import com.supplychain.saas.module.srm.vo.DeliverableOrderVO;
import com.supplychain.saas.module.srm.vo.DeliveryNoticeVO;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class SrmDeliveryNoticeServiceImpl implements SrmDeliveryNoticeService {

    private final SrmDeliveryNoticeMapper deliveryNoticeMapper;
    private final SrmDeliveryNoticeLineMapper deliveryNoticeLineMapper;

    public SrmDeliveryNoticeServiceImpl(
        SrmDeliveryNoticeMapper deliveryNoticeMapper,
        SrmDeliveryNoticeLineMapper deliveryNoticeLineMapper
    ) {
        this.deliveryNoticeMapper = deliveryNoticeMapper;
        this.deliveryNoticeLineMapper = deliveryNoticeLineMapper;
    }

    @Override
    public List<DeliveryNoticeVO> list(DeliveryNoticeQueryDTO query) {
        return deliveryNoticeMapper.selectList(query);
    }

    @Override
    public DeliveryNoticeVO detail(DeliveryNoticeQueryDTO query) {
        return deliveryNoticeMapper.selectDetail(query);
    }

    @Override
    public DeliveryNoticeVO create(String tenantId, String operator, DeliveryNoticeSaveDTO request) {
        deliveryNoticeMapper.insertDeliveryNotice(tenantId, operator, request);
        if (request.lines() != null) {
            deliveryNoticeLineMapper.replaceLines(tenantId, request.deliveryNoticeId(), operator, request.lines());
        }
        return deliveryNoticeMapper.selectDetail(new DeliveryNoticeQueryDTO(tenantId, null, operator, request.deliveryNoticeId(), null, null, null, null, false));
    }

    @Override
    public DeliveryNoticeVO update(String tenantId, String deliveryNoticeId, String operator, DeliveryNoticeSaveDTO request) {
        deliveryNoticeMapper.updateDeliveryNotice(tenantId, deliveryNoticeId, operator, request);
        if (request.lines() != null) {
            deliveryNoticeLineMapper.replaceLines(tenantId, deliveryNoticeId, operator, request.lines());
        }
        return deliveryNoticeMapper.selectDetail(new DeliveryNoticeQueryDTO(tenantId, null, operator, deliveryNoticeId, null, null, null, null, false));
    }

    @Override
    public DeliveryNoticeVO submit(String tenantId, String deliveryNoticeId, String operator, DeliveryNoticeSubmitDTO request) {
        deliveryNoticeMapper.updateStatus(tenantId, deliveryNoticeId, "SUBMITTED", "PENDING_SYNC", operator);
        deliveryNoticeLineMapper.applyPlannedDeliveryQty(tenantId, deliveryNoticeId, operator);
        return deliveryNoticeMapper.selectDetail(new DeliveryNoticeQueryDTO(tenantId, null, operator, deliveryNoticeId, null, null, null, null, false));
    }

    @Override
    public DeliveryNoticeVO cancel(String tenantId, String deliveryNoticeId, String operator) {
        deliveryNoticeMapper.updateStatus(tenantId, deliveryNoticeId, "CANCELLED", "NO_NEED", operator);
        return deliveryNoticeMapper.selectDetail(new DeliveryNoticeQueryDTO(tenantId, null, operator, deliveryNoticeId, null, null, null, null, false));
    }

    @Override
    public DeliveryNoticeVO close(String tenantId, String deliveryNoticeId, String operator) {
        deliveryNoticeMapper.updateStatus(tenantId, deliveryNoticeId, "CLOSED", null, operator);
        return deliveryNoticeMapper.selectDetail(new DeliveryNoticeQueryDTO(tenantId, null, operator, deliveryNoticeId, null, null, null, null, false));
    }

    @Override
    public List<DeliverableOrderVO> deliverableOrders(DeliveryNoticeQueryDTO query) {
        return deliveryNoticeMapper.selectDeliverableOrders(query);
    }

    @Override
    public List<DeliverableOrderLineVO> deliverableLines(DeliveryNoticeQueryDTO query) {
        return deliveryNoticeLineMapper.selectDeliverableLines(query);
    }
}
