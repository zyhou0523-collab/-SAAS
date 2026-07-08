package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.OrderConfirmDTO;
import com.supplychain.saas.module.srm.dto.PurchaseOrderQueryDTO;
import com.supplychain.saas.module.srm.vo.OrderConfirmVO;
import com.supplychain.saas.module.srm.vo.PurchaseOrderVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;

public interface SrmOrderConfirmService {

    List<OrderConfirmVO> list(PurchaseOrderQueryDTO query);

    PageResult<OrderConfirmVO> page(PurchaseOrderQueryDTO query, Integer pageNum, Integer pageSize);

    OrderConfirmVO detail(PurchaseOrderQueryDTO query, String confirmId);

    PurchaseOrderVO confirm(String tenantId, String purchaseOrderId, String userId, String operator, boolean supplierScoped, OrderConfirmDTO request);

    PurchaseOrderVO reject(String tenantId, String purchaseOrderId, String userId, String operator, boolean supplierScoped, OrderConfirmDTO request);

    List<OrderConfirmVO> records(String tenantId, String purchaseOrderId, String userId, boolean supplierScoped);
}
