package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.QuotationLineVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmQuotationLineMapper {

    List<QuotationLineVO> selectByQuotation(@Param("tenantId") String tenantId, @Param("quotationId") String quotationId);

    int clearLines(@Param("tenantId") String tenantId, @Param("quotationId") String quotationId, @Param("operator") String operator);

    int replaceLines(@Param("tenantId") String tenantId, @Param("quotationId") String quotationId, @Param("operator") String operator, @Param("lines") List<QuotationLineVO> lines);
}
