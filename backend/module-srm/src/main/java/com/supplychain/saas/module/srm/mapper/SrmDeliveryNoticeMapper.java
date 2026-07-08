package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.DeliveryNoticeQueryDTO;
import com.supplychain.saas.module.srm.dto.DeliveryNoticeSaveDTO;
import com.supplychain.saas.module.srm.vo.DeliverableOrderVO;
import com.supplychain.saas.module.srm.vo.DeliveryNoticeVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmDeliveryNoticeMapper {

    List<DeliveryNoticeVO> selectList(@Param("query") DeliveryNoticeQueryDTO query);

    List<DeliveryNoticeVO> selectPage(@Param("query") DeliveryNoticeQueryDTO query, @Param("offset") int offset, @Param("limit") int limit);

    long countList(@Param("query") DeliveryNoticeQueryDTO query);

    DeliveryNoticeVO selectDetail(@Param("query") DeliveryNoticeQueryDTO query);

    int insertDeliveryNotice(@Param("tenantId") String tenantId, @Param("operator") String operator, @Param("request") DeliveryNoticeSaveDTO request);

    int updateDeliveryNotice(@Param("tenantId") String tenantId, @Param("deliveryNoticeId") String deliveryNoticeId, @Param("operator") String operator, @Param("request") DeliveryNoticeSaveDTO request);

    int updateStatus(@Param("tenantId") String tenantId, @Param("deliveryNoticeId") String deliveryNoticeId, @Param("deliveryStatus") String deliveryStatus, @Param("integrationStatus") String integrationStatus, @Param("operator") String operator);

    List<DeliverableOrderVO> selectDeliverableOrders(@Param("query") DeliveryNoticeQueryDTO query);
}
