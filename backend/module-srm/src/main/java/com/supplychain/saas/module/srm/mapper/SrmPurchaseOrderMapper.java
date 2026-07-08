package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.PurchaseOrderQueryDTO;
import com.supplychain.saas.module.srm.dto.PurchaseOrderSaveDTO;
import com.supplychain.saas.module.srm.vo.PurchaseOrderVO;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmPurchaseOrderMapper {

    List<PurchaseOrderVO> selectList(@Param("query") PurchaseOrderQueryDTO query);

    List<PurchaseOrderVO> selectPage(@Param("query") PurchaseOrderQueryDTO query, @Param("offset") int offset, @Param("limit") int limit);

    long countList(@Param("query") PurchaseOrderQueryDTO query);

    PurchaseOrderVO selectDetail(@Param("query") PurchaseOrderQueryDTO query);

    int insertPurchaseOrder(@Param("tenantId") String tenantId, @Param("operator") String operator, @Param("request") PurchaseOrderSaveDTO request);

    int updatePurchaseOrder(@Param("tenantId") String tenantId, @Param("purchaseOrderId") String purchaseOrderId, @Param("operator") String operator, @Param("request") PurchaseOrderSaveDTO request);

    int updateStatus(@Param("tenantId") String tenantId, @Param("purchaseOrderId") String purchaseOrderId, @Param("status") String status, @Param("operator") String operator);

    Map<String, Object> selectSourceTrace(@Param("tenantId") String tenantId, @Param("purchaseOrderId") String purchaseOrderId);
}
