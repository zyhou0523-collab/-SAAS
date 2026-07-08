package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.vo.OrderChangeRecordVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmOrderChangeRecordMapper {

    List<OrderChangeRecordVO> selectByOrder(@Param("tenantId") String tenantId, @Param("purchaseOrderId") String purchaseOrderId);

    int insertRecord(@Param("tenantId") String tenantId, @Param("purchaseOrderId") String purchaseOrderId, @Param("changeType") String changeType, @Param("beforeValue") String beforeValue, @Param("afterValue") String afterValue, @Param("operator") String operator, @Param("remark") String remark);
}
