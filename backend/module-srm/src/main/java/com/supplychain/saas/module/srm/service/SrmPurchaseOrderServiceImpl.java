package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.PurchaseOrderPublishDTO;
import com.supplychain.saas.module.srm.dto.PurchaseOrderQueryDTO;
import com.supplychain.saas.module.srm.dto.PurchaseOrderSaveDTO;
import com.supplychain.saas.module.srm.mapper.SrmOrderChangeRecordMapper;
import com.supplychain.saas.module.srm.mapper.SrmOrderConfirmMapper;
import com.supplychain.saas.module.srm.mapper.SrmPurchaseOrderEventMapper;
import com.supplychain.saas.module.srm.mapper.SrmPurchaseOrderLineMapper;
import com.supplychain.saas.module.srm.mapper.SrmPurchaseOrderMapper;
import com.supplychain.saas.module.srm.vo.PurchaseOrderEventVO;
import com.supplychain.saas.module.srm.vo.PurchaseOrderVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SrmPurchaseOrderServiceImpl implements SrmPurchaseOrderService {

    private final SrmPurchaseOrderMapper purchaseOrderMapper;
    private final SrmPurchaseOrderLineMapper lineMapper;
    private final SrmOrderConfirmMapper confirmMapper;
    private final SrmOrderChangeRecordMapper changeRecordMapper;
    private final SrmPurchaseOrderEventMapper eventMapper;

    public SrmPurchaseOrderServiceImpl(
        SrmPurchaseOrderMapper purchaseOrderMapper,
        SrmPurchaseOrderLineMapper lineMapper,
        SrmOrderConfirmMapper confirmMapper,
        SrmOrderChangeRecordMapper changeRecordMapper,
        SrmPurchaseOrderEventMapper eventMapper
    ) {
        this.purchaseOrderMapper = purchaseOrderMapper;
        this.lineMapper = lineMapper;
        this.confirmMapper = confirmMapper;
        this.changeRecordMapper = changeRecordMapper;
        this.eventMapper = eventMapper;
    }

    @Override
    public List<PurchaseOrderVO> list(PurchaseOrderQueryDTO query) {
        return purchaseOrderMapper.selectList(query);
    }

    @Override
    public PageResult<PurchaseOrderVO> page(PurchaseOrderQueryDTO query, Integer pageNum, Integer pageSize) {
        int normalizedPageSize = PageResult.normalizePageSize(pageSize);
        return PageResult.of(
            purchaseOrderMapper.selectPage(query, PageResult.offset(pageNum, pageSize), normalizedPageSize),
            purchaseOrderMapper.countList(query),
            pageNum,
            pageSize
        );
    }

    @Override
    public PurchaseOrderVO detail(PurchaseOrderQueryDTO query) {
        PurchaseOrderVO detail = purchaseOrderMapper.selectDetail(query);
        if (detail == null) {
            return null;
        }
        return new PurchaseOrderVO(
            detail.purchaseOrderId(),
            detail.tenantId(),
            detail.poNo(),
            detail.sourceType(),
            detail.sourceInquiryId(),
            detail.sourceQuotationId(),
            detail.sourcePriceCompareId(),
            detail.supplierId(),
            detail.supplierCode(),
            detail.supplierName(),
            detail.poStatus(),
            detail.poStatusName(),
            detail.confirmStatus(),
            detail.confirmStatusName(),
            detail.integrationStatus(),
            detail.integrationStatusName(),
            detail.orderDate(),
            detail.requiredDeliveryDate(),
            detail.currency(),
            detail.targetPlantId(),
            detail.targetPlantCode(),
            detail.targetPlantName(),
            detail.targetWarehouseId(),
            detail.targetWarehouseCode(),
            detail.targetWarehouseName(),
            detail.receiveAddress(),
            detail.owner(),
            detail.totalUntaxedAmount(),
            detail.totalTaxAmount(),
            detail.totalTaxIncludedAmount(),
            detail.createBy(),
            detail.createTime(),
            detail.updateBy(),
            detail.updateTime(),
            detail.remark(),
            lineMapper.selectByOrder(query.tenantId(), query.purchaseOrderId()),
            confirmMapper.selectByOrder(query.tenantId(), query.purchaseOrderId()),
            changeRecordMapper.selectByOrder(query.tenantId(), query.purchaseOrderId()),
            eventMapper.selectByOrder(query.tenantId(), query.purchaseOrderId())
        );
    }

    @Override
    @Transactional
    public PurchaseOrderVO create(String tenantId, String operator, PurchaseOrderSaveDTO request) {
        purchaseOrderMapper.insertPurchaseOrder(tenantId, operator, request);
        PurchaseOrderVO created = purchaseOrderMapper.selectList(new PurchaseOrderQueryDTO(tenantId, null, operator, null, request.poNo(), null, null, false))
            .stream()
            .findFirst()
            .orElse(null);
        if (created == null) {
            return null;
        }
        if (request.lines() != null && !request.lines().isEmpty()) {
            lineMapper.clearLines(tenantId, created.purchaseOrderId(), operator);
            lineMapper.replaceLines(tenantId, created.purchaseOrderId(), operator, request.lines());
        }
        return detail(new PurchaseOrderQueryDTO(tenantId, null, operator, created.purchaseOrderId(), null, null, null, false));
    }

    @Override
    @Transactional
    public PurchaseOrderVO update(String tenantId, String purchaseOrderId, String operator, PurchaseOrderSaveDTO request) {
        purchaseOrderMapper.updatePurchaseOrder(tenantId, purchaseOrderId, operator, request);
        if (request.lines() != null) {
            lineMapper.clearLines(tenantId, purchaseOrderId, operator);
        }
        if (request.lines() != null && !request.lines().isEmpty()) {
            lineMapper.replaceLines(tenantId, purchaseOrderId, operator, request.lines());
        }
        changeRecordMapper.insertRecord(tenantId, purchaseOrderId, "UPDATE", "", "", operator, "更新采购订单");
        return purchaseOrderMapper.selectDetail(new PurchaseOrderQueryDTO(tenantId, null, operator, purchaseOrderId, null, null, null, false));
    }

    @Override
    @Transactional
    public PurchaseOrderVO publish(String tenantId, String purchaseOrderId, String operator, PurchaseOrderPublishDTO request) {
        purchaseOrderMapper.updateStatus(tenantId, purchaseOrderId, "PENDING_CONFIRM", operator);
        changeRecordMapper.insertRecord(tenantId, purchaseOrderId, "PUBLISH", "DRAFT", "PENDING_CONFIRM", operator, request == null ? "发布采购订单" : request.publishRemark());
        return purchaseOrderMapper.selectDetail(new PurchaseOrderQueryDTO(tenantId, null, operator, purchaseOrderId, null, null, null, false));
    }

    @Override
    @Transactional
    public PurchaseOrderVO cancel(String tenantId, String purchaseOrderId, String operator) {
        purchaseOrderMapper.updateStatus(tenantId, purchaseOrderId, "CANCELLED", operator);
        changeRecordMapper.insertRecord(tenantId, purchaseOrderId, "CANCEL", "", "CANCELLED", operator, "取消采购订单");
        return purchaseOrderMapper.selectDetail(new PurchaseOrderQueryDTO(tenantId, null, operator, purchaseOrderId, null, null, null, false));
    }

    @Override
    @Transactional
    public PurchaseOrderVO close(String tenantId, String purchaseOrderId, String operator) {
        purchaseOrderMapper.updateStatus(tenantId, purchaseOrderId, "CLOSED", operator);
        changeRecordMapper.insertRecord(tenantId, purchaseOrderId, "CLOSE", "", "CLOSED", operator, "关闭采购订单");
        return purchaseOrderMapper.selectDetail(new PurchaseOrderQueryDTO(tenantId, null, operator, purchaseOrderId, null, null, null, false));
    }

    @Override
    public Map<String, Object> sourceTrace(String tenantId, String purchaseOrderId) {
        return purchaseOrderMapper.selectSourceTrace(tenantId, purchaseOrderId);
    }

    @Override
    public List<PurchaseOrderEventVO> integrationRecords(String tenantId, String purchaseOrderId) {
        return eventMapper.selectIntegrationRecords(tenantId, purchaseOrderId);
    }
}
