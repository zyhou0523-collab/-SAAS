package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.ReconciliationQueryDTO;
import com.supplychain.saas.module.srm.dto.ReconciliationSaveDTO;
import com.supplychain.saas.module.srm.mapper.SrmReconciliationLineMapper;
import com.supplychain.saas.module.srm.mapper.SrmReconciliationMapper;
import com.supplychain.saas.module.srm.vo.ReconciliationVO;
import java.util.List;
import org.springframework.stereotype.Service;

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
    public ReconciliationVO detail(ReconciliationQueryDTO query) {
        return reconciliationMapper.selectDetail(query);
    }

    @Override
    public ReconciliationVO create(String tenantId, String operator, ReconciliationSaveDTO request) {
        reconciliationMapper.insertReconciliation(tenantId, operator, request);
        reconciliationLineMapper.generateLinesFromFulfillmentResults(tenantId, request.reconciliationId(), request.fulfillmentResultIds(), operator);
        return reconciliationMapper.selectDetail(new ReconciliationQueryDTO(tenantId, null, operator, request.reconciliationId(), null, null, null, false));
    }

    @Override
    public ReconciliationVO submit(String tenantId, String reconciliationId, String operator) {
        return updateStatus(tenantId, reconciliationId, "PENDING_SUPPLIER_CONFIRM", operator, "提交供应商确认");
    }

    @Override
    public ReconciliationVO supplierConfirm(String tenantId, String reconciliationId, String operator, String remark) {
        return updateStatus(tenantId, reconciliationId, "CONFIRMED", operator, remark);
    }

    @Override
    public ReconciliationVO reject(String tenantId, String reconciliationId, String operator, String reason) {
        return updateStatus(tenantId, reconciliationId, "REJECTED", operator, reason);
    }

    @Override
    public ReconciliationVO close(String tenantId, String reconciliationId, String operator) {
        return updateStatus(tenantId, reconciliationId, "CLOSED", operator, "关闭对账单");
    }

    private ReconciliationVO updateStatus(String tenantId, String reconciliationId, String status, String operator, String remark) {
        reconciliationMapper.updateStatus(tenantId, reconciliationId, status, operator, remark);
        return reconciliationMapper.selectDetail(new ReconciliationQueryDTO(tenantId, null, operator, reconciliationId, null, null, null, false));
    }
}
