package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.FulfillmentResultSaveDTO.FulfillmentResultLineSaveDTO;
import com.supplychain.saas.module.srm.vo.FulfillmentResultLineVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmFulfillmentResultLineMapper {

    List<FulfillmentResultLineVO> selectByResult(@Param("tenantId") String tenantId, @Param("fulfillmentResultId") String fulfillmentResultId);

    int clearLines(@Param("tenantId") String tenantId, @Param("fulfillmentResultId") String fulfillmentResultId, @Param("operator") String operator);

    int replaceLines(
        @Param("tenantId") String tenantId,
        @Param("fulfillmentResultId") String fulfillmentResultId,
        @Param("operator") String operator,
        @Param("lines") List<FulfillmentResultLineSaveDTO> lines
    );

    int applyFulfillmentProgress(@Param("tenantId") String tenantId, @Param("fulfillmentResultId") String fulfillmentResultId, @Param("operator") String operator);
}
