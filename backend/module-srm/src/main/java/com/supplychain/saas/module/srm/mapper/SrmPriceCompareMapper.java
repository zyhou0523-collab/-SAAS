package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.PriceCompareQueryDTO;
import com.supplychain.saas.module.srm.dto.PriceRecommendDTO;
import com.supplychain.saas.module.srm.vo.PriceCompareVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmPriceCompareMapper {

    PriceCompareVO selectCompare(@Param("query") PriceCompareQueryDTO query);

    int upsertRecommendation(@Param("tenantId") String tenantId, @Param("operator") String operator, @Param("request") PriceRecommendDTO request);
}
