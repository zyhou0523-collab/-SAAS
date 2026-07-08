package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.PurchaseOrderEventDTO;
import com.supplychain.saas.module.srm.vo.PurchaseOrderEventVO;
import java.util.List;

public interface SrmPurchaseOrderEventService {

    PurchaseOrderEventVO emit(String tenantId, String purchaseOrderId, String operator, PurchaseOrderEventDTO request);

    List<PurchaseOrderEventVO> list(String tenantId, String purchaseOrderId);
}
