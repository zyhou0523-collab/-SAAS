package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.ReconciliationQueryDTO;
import com.supplychain.saas.module.srm.dto.ReconciliationSaveDTO;
import com.supplychain.saas.module.srm.mapper.SrmReconciliationLineMapper;
import com.supplychain.saas.module.srm.mapper.SrmReconciliationMapper;
import com.supplychain.saas.module.srm.vo.ReconciliationVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SrmReconciliationServiceImpl implements SrmReconciliationService {

    private final SrmReconciliationMapper reconciliationMapper;
    private final SrmReconciliationLineMapper reconciliationLineMapper;

    public SrmReconciliationServiceImpl(
        SrmReconciliationMapper reconciliationMapper,
        SrmReconciliationLineMapper reconciliationLineMapper
    ) {
        this.reconciliationMapper = reconciliationMapper;
        this.reconciliationLineMapper = reconciliationLineMapper;
    }

    @Override
    public List<ReconciliationVO> list(ReconciliationQueryDTO query) {
        return reconciliationMapper.selectList(query);
    }

    @Override
    public PageResult<ReconciliationVO> page(ReconciliationQueryDTO query, Integer pageNum, Integer pageSize) {
        int normalizedPageSize = PageResult.normalizePageSize(pageSize);
        return PageResult.of(
            reconciliationMapper.selectPage(query, PageResult.offset(pageNum, pageSize), normalizedPageSize),
            reconciliationMapper.countList(query),
            pageNum,
            pageSize
        );
    }

    @Override
    public ReconciliationVO detail(ReconciliationQueryDTO query) {
        ReconciliationVO detail = reconciliationMapper.selectDetail(query);
        if (detail == null) {
            return null;
        }
        return new ReconciliationVO(
            detail.reconciliationId(),
            detail.tenantId(),
            detail.reconciliationNo(),
            detail.supplierId(),
            detail.supplierCode(),
            detail.supplierName(),
            detail.purchaseOrderNos(),
            detail.deliveryNoticeNos(),
            detail.reconciliationStatus(),
            detail.reconciliationStatusName(),
            detail.invoiceStatus(),
            detail.totalConfirmedQty(),
            detail.totalUntaxedAmount(),
            detail.totalTaxAmount(),
            detail.totalTaxIncludedAmount(),
            detail.currency(),
            detail.supplierConfirmBy(),
            detail.supplierConfirmTime(),
            detail.erpReconciliationNo(),
            detail.sapReconciliationNo(),
            reconciliationLineMapper.selectByReconciliation(query.tenantId(), query.reconciliationId()),
            detail.createTime(),
            detail.remark()
        );
    }

    @Override
    @Transactional
    public ReconciliationVO create(String tenantId, String operator, ReconciliationSaveDTO request) {
        reconciliationMapper.insertReconciliation(tenantId, operator, request);
        reconciliationLineMapper.generateLinesFromFulfillmentResults(tenantId, request.reconciliationId(), request.fulfillmentResultIds(), operator);
        return reconciliationMapper.selectDetail(new ReconciliationQueryDTO(tenantId, null, operator, request.reconciliationId(), null, null, null, false));
    }

    @Override
    @Transactional
    public ReconciliationVO submit(String tenantId, String reconciliationId, String operator) {
        return updateStatus(tenantId, reconciliationId, "PENDING_SUPPLIER_CONFIRM", operator, "提交供应商确认");
    }

    @Override
    @Transactional
    public ReconciliationVO supplierConfirm(String tenantId, String reconciliationId, String operator, String remark) {
        return updateStatus(tenantId, reconciliationId, "CONFIRMED", operator, remark);
    }

    @Override
    @Transactional
    public ReconciliationVO reject(String tenantId, String reconciliationId, String operator, String reason) {
        return updateStatus(tenantId, reconciliationId, "REJECTED", operator, reason);
    }

    @Override
    @Transactional
    public ReconciliationVO close(String tenantId, String reconciliationId, String operator) {
        return updateStatus(tenantId, reconciliationId, "CLOSED", operator, "关闭对账单");
    }

    private ReconciliationVO updateStatus(String tenantId, String reconciliationId, String status, String operator, String remark) {
        reconciliationMapper.updateStatus(tenantId, reconciliationId, status, operator, remark);
        return reconciliationMapper.selectDetail(new ReconciliationQueryDTO(tenantId, null, operator, reconciliationId, null, null, null, false));
    }
}
