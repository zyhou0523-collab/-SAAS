package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.DeliveryNoticeQueryDTO;
import com.supplychain.saas.module.srm.dto.DeliveryNoticeSaveDTO;
import com.supplychain.saas.module.srm.dto.DeliveryNoticeSubmitDTO;
import com.supplychain.saas.module.srm.mapper.SrmDeliveryNoticeLineMapper;
import com.supplychain.saas.module.srm.mapper.SrmDeliveryNoticeMapper;
import com.supplychain.saas.module.srm.mapper.SrmDeliveryIntegrationLogMapper;
import com.supplychain.saas.module.srm.vo.DeliverableOrderLineVO;
import com.supplychain.saas.module.srm.vo.DeliverableOrderVO;
import com.supplychain.saas.module.srm.vo.DeliveryNoticeVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SrmDeliveryNoticeServiceImpl implements SrmDeliveryNoticeService {

    private final SrmDeliveryNoticeMapper deliveryNoticeMapper;
    private final SrmDeliveryNoticeLineMapper deliveryNoticeLineMapper;
    private final SrmDeliveryIntegrationLogMapper integrationLogMapper;

    public SrmDeliveryNoticeServiceImpl(
        SrmDeliveryNoticeMapper deliveryNoticeMapper,
        SrmDeliveryNoticeLineMapper deliveryNoticeLineMapper,
        SrmDeliveryIntegrationLogMapper integrationLogMapper
    ) {
        this.deliveryNoticeMapper = deliveryNoticeMapper;
        this.deliveryNoticeLineMapper = deliveryNoticeLineMapper;
        this.integrationLogMapper = integrationLogMapper;
    }

    @Override
    public List<DeliveryNoticeVO> list(DeliveryNoticeQueryDTO query) {
        return deliveryNoticeMapper.selectList(query);
    }

    @Override
    public PageResult<DeliveryNoticeVO> page(DeliveryNoticeQueryDTO query, Integer pageNum, Integer pageSize) {
        int normalizedPageSize = PageResult.normalizePageSize(pageSize);
        return PageResult.of(
            deliveryNoticeMapper.selectPage(query, PageResult.offset(pageNum, pageSize), normalizedPageSize),
            deliveryNoticeMapper.countList(query),
            pageNum,
            pageSize
        );
    }

    @Override
    public DeliveryNoticeVO detail(DeliveryNoticeQueryDTO query) {
        DeliveryNoticeVO detail = deliveryNoticeMapper.selectDetail(query);
        if (detail == null) {
            return null;
        }
        return new DeliveryNoticeVO(
            detail.deliveryNoticeId(),
            detail.tenantId(),
            detail.deliveryNoticeNo(),
            detail.supplierId(),
            detail.supplierCode(),
            detail.supplierName(),
            detail.purchaseOrderId(),
            detail.purchaseOrderNo(),
            detail.factoryId(),
            detail.factoryCode(),
            detail.receivingLocationId(),
            detail.receivingLocationCode(),
            detail.expectedArrivalDate(),
            detail.contactName(),
            detail.contactPhone(),
            detail.vehicleNo(),
            detail.logisticsNo(),
            detail.deliveryStatus(),
            detail.deliveryStatusName(),
            detail.integrationStatus(),
            detail.integrationStatusName(),
            detail.externalSystemCode(),
            detail.externalBusinessId(),
            detail.totalCurrentDeliveryQty(),
            deliveryNoticeLineMapper.selectLines(query.tenantId(), query.deliveryNoticeId()),
            integrationLogMapper.selectRecords(query.tenantId(), query.deliveryNoticeId()),
            detail.createTime(),
            detail.remark()
        );
    }

    @Override
    @Transactional
    public DeliveryNoticeVO create(String tenantId, String operator, DeliveryNoticeSaveDTO request) {
        deliveryNoticeMapper.insertDeliveryNotice(tenantId, operator, request);
        if (request.lines() != null && !request.lines().isEmpty()) {
            deliveryNoticeLineMapper.clearLines(tenantId, request.deliveryNoticeId(), operator);
            deliveryNoticeLineMapper.replaceLines(tenantId, request.deliveryNoticeId(), operator, request.lines());
        }
        return deliveryNoticeMapper.selectDetail(new DeliveryNoticeQueryDTO(tenantId, null, operator, request.deliveryNoticeId(), null, null, null, null, false));
    }

    @Override
    @Transactional
    public DeliveryNoticeVO update(String tenantId, String deliveryNoticeId, String operator, DeliveryNoticeSaveDTO request) {
        deliveryNoticeMapper.updateDeliveryNotice(tenantId, deliveryNoticeId, operator, request);
        if (request.lines() != null) {
            deliveryNoticeLineMapper.clearLines(tenantId, deliveryNoticeId, operator);
        }
        if (request.lines() != null && !request.lines().isEmpty()) {
            deliveryNoticeLineMapper.replaceLines(tenantId, deliveryNoticeId, operator, request.lines());
        }
        return deliveryNoticeMapper.selectDetail(new DeliveryNoticeQueryDTO(tenantId, null, operator, deliveryNoticeId, null, null, null, null, false));
    }

    @Override
    @Transactional
    public DeliveryNoticeVO submit(String tenantId, String deliveryNoticeId, String operator, DeliveryNoticeSubmitDTO request) {
        deliveryNoticeMapper.updateStatus(tenantId, deliveryNoticeId, "SUBMITTED", "PENDING_SYNC", operator);
        deliveryNoticeLineMapper.applyPlannedDeliveryQty(tenantId, deliveryNoticeId, operator);
        return deliveryNoticeMapper.selectDetail(new DeliveryNoticeQueryDTO(tenantId, null, operator, deliveryNoticeId, null, null, null, null, false));
    }

    @Override
    @Transactional
    public DeliveryNoticeVO cancel(String tenantId, String deliveryNoticeId, String operator) {
        deliveryNoticeMapper.updateStatus(tenantId, deliveryNoticeId, "CANCELLED", "NO_NEED", operator);
        return deliveryNoticeMapper.selectDetail(new DeliveryNoticeQueryDTO(tenantId, null, operator, deliveryNoticeId, null, null, null, null, false));
    }

    @Override
    @Transactional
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
