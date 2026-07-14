package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.DeliveryNoticeQueryDTO;
import com.supplychain.saas.module.srm.vo.DeliverableOrderLineVO;
import com.supplychain.saas.module.srm.vo.DeliveryNoticeLineVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmDeliveryNoticeLineMapper {

    List<DeliveryNoticeLineVO> selectLines(@Param("tenantId") String tenantId, @Param("deliveryNoticeId") String deliveryNoticeId);

    List<DeliverableOrderLineVO> selectDeliverableLines(@Param("query") DeliveryNoticeQueryDTO query);

    int clearLines(@Param("tenantId") String tenantId, @Param("deliveryNoticeId") String deliveryNoticeId, @Param("operator") String operator);

    int replaceLines(@Param("tenantId") String tenantId, @Param("deliveryNoticeId") String deliveryNoticeId, @Param("operator") String operator, @Param("lines") List<DeliveryNoticeLineVO> lines);

    int applyPlannedDeliveryQty(@Param("tenantId") String tenantId, @Param("deliveryNoticeId") String deliveryNoticeId, @Param("operator") String operator);
}
