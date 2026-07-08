package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.PurchaseOrderEventDTO;
import com.supplychain.saas.module.srm.mapper.SrmPurchaseOrderEventMapper;
import com.supplychain.saas.module.srm.vo.PurchaseOrderEventVO;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class SrmPurchaseOrderEventServiceImpl implements SrmPurchaseOrderEventService {

    private final SrmPurchaseOrderEventMapper eventMapper;

    public SrmPurchaseOrderEventServiceImpl(SrmPurchaseOrderEventMapper eventMapper) {
        this.eventMapper = eventMapper;
    }

    @Override
    public PurchaseOrderEventVO emit(String tenantId, String purchaseOrderId, String operator, PurchaseOrderEventDTO request) {
        eventMapper.insertEvent(tenantId, purchaseOrderId, operator, request);
        return eventMapper.selectByOrder(tenantId, purchaseOrderId)
            .stream()
            .findFirst()
            .orElse(null);
    }

    @Override
    public List<PurchaseOrderEventVO> list(String tenantId, String purchaseOrderId) {
        return eventMapper.selectByOrder(tenantId, purchaseOrderId);
    }
}
