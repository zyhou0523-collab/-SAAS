package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.PurchaseOrderEventDTO;
import com.supplychain.saas.module.srm.vo.PurchaseOrderEventVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmPurchaseOrderEventMapper {

    List<PurchaseOrderEventVO> selectByOrder(@Param("tenantId") String tenantId, @Param("purchaseOrderId") String purchaseOrderId);

    List<PurchaseOrderEventVO> selectIntegrationRecords(@Param("tenantId") String tenantId, @Param("purchaseOrderId") String purchaseOrderId);

    int insertEvent(@Param("tenantId") String tenantId, @Param("purchaseOrderId") String purchaseOrderId, @Param("operator") String operator, @Param("request") PurchaseOrderEventDTO request);
}
