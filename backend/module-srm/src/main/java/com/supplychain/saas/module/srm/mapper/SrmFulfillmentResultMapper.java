package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.FulfillmentExternalCallbackDTO;
import com.supplychain.saas.module.srm.dto.FulfillmentResultQueryDTO;
import com.supplychain.saas.module.srm.dto.FulfillmentResultSaveDTO;
import com.supplychain.saas.module.srm.vo.FulfillmentResultVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmFulfillmentResultMapper {

    List<FulfillmentResultVO> selectList(@Param("query") FulfillmentResultQueryDTO query);

    List<FulfillmentResultVO> selectPage(@Param("query") FulfillmentResultQueryDTO query, @Param("offset") int offset, @Param("limit") int limit);

    long countList(@Param("query") FulfillmentResultQueryDTO query);

    List<FulfillmentResultVO> selectExceptions(@Param("query") FulfillmentResultQueryDTO query);

    FulfillmentResultVO selectDetail(@Param("query") FulfillmentResultQueryDTO query);

    FulfillmentResultVO selectLatestBySourceBusinessNo(@Param("tenantId") String tenantId, @Param("sourceBusinessNo") String sourceBusinessNo);

    int insertFulfillmentResult(@Param("tenantId") String tenantId, @Param("operator") String operator, @Param("request") FulfillmentResultSaveDTO request);

    int insertExternalCallback(@Param("tenantId") String tenantId, @Param("operator") String operator, @Param("request") FulfillmentExternalCallbackDTO request);
}
