package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.PriceCompareQueryDTO;
import com.supplychain.saas.module.srm.dto.PriceRecommendDTO;
import com.supplychain.saas.module.srm.dto.InquiryLineVO;
import com.supplychain.saas.module.srm.vo.QuotationVO;
import com.supplychain.saas.module.srm.vo.PriceCompareVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmPriceCompareMapper {

    PriceCompareVO selectCompare(@Param("query") PriceCompareQueryDTO query);

    List<InquiryLineVO> selectInquiryLines(@Param("tenantId") String tenantId, @Param("inquiryId") String inquiryId);

    List<QuotationVO> selectQuotations(@Param("tenantId") String tenantId, @Param("inquiryId") String inquiryId);

    List<PriceCompareVO.RecommendLine> selectRecommendations(@Param("tenantId") String tenantId, @Param("inquiryId") String inquiryId);

    int upsertRecommendation(@Param("tenantId") String tenantId, @Param("operator") String operator, @Param("request") PriceRecommendDTO request);
}
