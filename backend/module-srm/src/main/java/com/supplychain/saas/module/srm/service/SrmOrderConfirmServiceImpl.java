package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.OrderConfirmDTO;
import com.supplychain.saas.module.srm.dto.PurchaseOrderQueryDTO;
import com.supplychain.saas.module.srm.mapper.SrmOrderChangeRecordMapper;
import com.supplychain.saas.module.srm.mapper.SrmOrderConfirmMapper;
import com.supplychain.saas.module.srm.mapper.SrmPurchaseOrderMapper;
import com.supplychain.saas.module.srm.vo.OrderConfirmVO;
import com.supplychain.saas.module.srm.vo.PurchaseOrderVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class SrmOrderConfirmServiceImpl implements SrmOrderConfirmService {

    private final SrmOrderConfirmMapper confirmMapper;
    private final SrmPurchaseOrderMapper purchaseOrderMapper;
    private final SrmOrderChangeRecordMapper changeRecordMapper;

    public SrmOrderConfirmServiceImpl(SrmOrderConfirmMapper confirmMapper, SrmPurchaseOrderMapper purchaseOrderMapper, SrmOrderChangeRecordMapper changeRecordMapper) {
        this.confirmMapper = confirmMapper;
        this.purchaseOrderMapper = purchaseOrderMapper;
        this.changeRecordMapper = changeRecordMapper;
    }

    @Override
    public List<OrderConfirmVO> list(PurchaseOrderQueryDTO query) {
        return confirmMapper.selectList(query);
    }

    @Override
    public PageResult<OrderConfirmVO> page(PurchaseOrderQueryDTO query, Integer pageNum, Integer pageSize) {
        int normalizedPageSize = PageResult.normalizePageSize(pageSize);
        return PageResult.of(
            confirmMapper.selectPage(query, PageResult.offset(pageNum, pageSize), normalizedPageSize),
            confirmMapper.countList(query),
            pageNum,
            pageSize
        );
    }

    @Override
    public OrderConfirmVO detail(PurchaseOrderQueryDTO query, String confirmId) {
        guardSupplierScope(query);
        return confirmMapper.selectDetail(query, confirmId);
    }

    @Override
    public PurchaseOrderVO confirm(String tenantId, String purchaseOrderId, String userId, String operator, boolean supplierScoped, OrderConfirmDTO request) {
        guardSupplierScope(new PurchaseOrderQueryDTO(tenantId, userId, operator, purchaseOrderId, null, null, null, supplierScoped));
        String confirmStatus = request == null || request.confirmStatus() == null ? "ACCEPTED" : request.confirmStatus();
        String poStatus = "PARTIAL_ACCEPTED".equals(confirmStatus) ? "PARTIAL_CONFIRMED" : "CONFIRMED";
        confirmMapper.upsertConfirm(tenantId, purchaseOrderId, operator, request == null ? new OrderConfirmDTO(confirmStatus, null, null, "供应商确认采购订单") : request);
        purchaseOrderMapper.updateStatus(tenantId, purchaseOrderId, poStatus, operator);
        changeRecordMapper.insertRecord(tenantId, purchaseOrderId, "CONFIRM", "PENDING_CONFIRM", poStatus, operator, "供应商确认采购订单");
        return purchaseOrderMapper.selectDetail(new PurchaseOrderQueryDTO(tenantId, userId, operator, purchaseOrderId, null, null, null, supplierScoped));
    }

    @Override
    public PurchaseOrderVO reject(String tenantId, String purchaseOrderId, String userId, String operator, boolean supplierScoped, OrderConfirmDTO request) {
        guardSupplierScope(new PurchaseOrderQueryDTO(tenantId, userId, operator, purchaseOrderId, null, null, null, supplierScoped));
        OrderConfirmDTO rejectRequest = request == null ? new OrderConfirmDTO("REJECTED", null, null, "供应商拒绝采购订单") : request;
        confirmMapper.upsertConfirm(tenantId, purchaseOrderId, operator, rejectRequest);
        purchaseOrderMapper.updateStatus(tenantId, purchaseOrderId, "REJECTED", operator);
        changeRecordMapper.insertRecord(tenantId, purchaseOrderId, "REJECT", "PENDING_CONFIRM", "REJECTED", operator, rejectRequest.confirmRemark());
        return purchaseOrderMapper.selectDetail(new PurchaseOrderQueryDTO(tenantId, userId, operator, purchaseOrderId, null, null, null, supplierScoped));
    }

    @Override
    public List<OrderConfirmVO> records(String tenantId, String purchaseOrderId, String userId, boolean supplierScoped) {
        guardSupplierScope(new PurchaseOrderQueryDTO(tenantId, userId, null, purchaseOrderId, null, null, null, supplierScoped));
        return confirmMapper.selectByOrder(tenantId, purchaseOrderId);
    }

    private void guardSupplierScope(PurchaseOrderQueryDTO query) {
        if (!Boolean.TRUE.equals(query.supplierScoped())) {
            return;
        }
        if (query.userId() == null || confirmMapper.countSupplierAccess(query.tenantId(), query.purchaseOrderId(), query.userId()) <= 0) {
            throw new IllegalArgumentException("Supplier purchase order scope denied");
        }
    }
}
