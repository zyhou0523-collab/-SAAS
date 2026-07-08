package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.DeliveryIntegrationEventDTO;
import com.supplychain.saas.module.srm.vo.DeliveryIntegrationLogVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmDeliveryIntegrationLogMapper {

    List<DeliveryIntegrationLogVO> selectRecords(@Param("tenantId") String tenantId, @Param("deliveryNoticeId") String deliveryNoticeId);

    int insertEventLog(
        @Param("tenantId") String tenantId,
        @Param("deliveryNoticeId") String deliveryNoticeId,
        @Param("userId") String userId,
        @Param("operator") String operator,
        @Param("eventCode") String eventCode,
        @Param("integrationStatus") String integrationStatus,
        @Param("request") DeliveryIntegrationEventDTO request
    );

    int insertRetrySuccessLog(@Param("tenantId") String tenantId, @Param("deliveryNoticeId") String deliveryNoticeId, @Param("userId") String userId, @Param("operator") String operator);
}
