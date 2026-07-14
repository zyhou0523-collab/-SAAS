package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.vo.PurchaseOrderLineVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmPurchaseOrderLineMapper {

    List<PurchaseOrderLineVO> selectByOrder(@Param("tenantId") String tenantId, @Param("purchaseOrderId") String purchaseOrderId);

    int clearLines(@Param("tenantId") String tenantId, @Param("purchaseOrderId") String purchaseOrderId, @Param("operator") String operator);

    int replaceLines(@Param("tenantId") String tenantId, @Param("purchaseOrderId") String purchaseOrderId, @Param("operator") String operator, @Param("lines") List<PurchaseOrderLineVO> lines);
}
