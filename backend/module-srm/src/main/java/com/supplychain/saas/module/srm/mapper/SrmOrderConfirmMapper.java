package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.OrderConfirmDTO;
import com.supplychain.saas.module.srm.dto.PurchaseOrderQueryDTO;
import com.supplychain.saas.module.srm.vo.OrderConfirmVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmOrderConfirmMapper {

    List<OrderConfirmVO> selectList(@Param("query") PurchaseOrderQueryDTO query);

    List<OrderConfirmVO> selectPage(@Param("query") PurchaseOrderQueryDTO query, @Param("offset") int offset, @Param("limit") int limit);

    long countList(@Param("query") PurchaseOrderQueryDTO query);

    OrderConfirmVO selectDetail(@Param("query") PurchaseOrderQueryDTO query, @Param("confirmId") String confirmId);

    List<OrderConfirmVO> selectByOrder(@Param("tenantId") String tenantId, @Param("purchaseOrderId") String purchaseOrderId);

    int upsertConfirm(@Param("tenantId") String tenantId, @Param("purchaseOrderId") String purchaseOrderId, @Param("operator") String operator, @Param("request") OrderConfirmDTO request);

    int countSupplierAccess(@Param("tenantId") String tenantId, @Param("purchaseOrderId") String purchaseOrderId, @Param("userId") String userId);
}
