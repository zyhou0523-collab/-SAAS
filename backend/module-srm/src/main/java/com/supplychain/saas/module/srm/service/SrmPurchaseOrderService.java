package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.PurchaseOrderPublishDTO;
import com.supplychain.saas.module.srm.dto.PurchaseOrderQueryDTO;
import com.supplychain.saas.module.srm.dto.PurchaseOrderSaveDTO;
import com.supplychain.saas.module.srm.vo.PurchaseOrderEventVO;
import com.supplychain.saas.module.srm.vo.PurchaseOrderVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
import java.util.Map;

public interface SrmPurchaseOrderService {

    List<PurchaseOrderVO> list(PurchaseOrderQueryDTO query);

    PageResult<PurchaseOrderVO> page(PurchaseOrderQueryDTO query, Integer pageNum, Integer pageSize);

    PurchaseOrderVO detail(PurchaseOrderQueryDTO query);

    PurchaseOrderVO create(String tenantId, String operator, PurchaseOrderSaveDTO request);

    PurchaseOrderVO update(String tenantId, String purchaseOrderId, String operator, PurchaseOrderSaveDTO request);

    PurchaseOrderVO publish(String tenantId, String purchaseOrderId, String operator, PurchaseOrderPublishDTO request);

    PurchaseOrderVO cancel(String tenantId, String purchaseOrderId, String operator);

    PurchaseOrderVO close(String tenantId, String purchaseOrderId, String operator);

    Map<String, Object> sourceTrace(String tenantId, String purchaseOrderId);

    List<PurchaseOrderEventVO> integrationRecords(String tenantId, String purchaseOrderId);
}
