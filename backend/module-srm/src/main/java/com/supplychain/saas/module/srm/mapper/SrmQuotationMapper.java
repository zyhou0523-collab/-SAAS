package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.QuotationQueryDTO;
import com.supplychain.saas.module.srm.dto.QuotationSaveDTO;
import com.supplychain.saas.module.srm.vo.QuotationVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmQuotationMapper {

    List<QuotationVO> selectList(@Param("query") QuotationQueryDTO query);

    List<QuotationVO> selectPage(@Param("query") QuotationQueryDTO query, @Param("offset") int offset, @Param("limit") int limit);

    long countList(@Param("query") QuotationQueryDTO query);

    QuotationVO selectDetail(@Param("query") QuotationQueryDTO query);

    int insertQuotation(@Param("tenantId") String tenantId, @Param("operator") String operator, @Param("request") QuotationSaveDTO request);

    int updateQuotation(@Param("tenantId") String tenantId, @Param("quotationId") String quotationId, @Param("operator") String operator, @Param("request") QuotationSaveDTO request);

    int updateStatus(@Param("tenantId") String tenantId, @Param("quotationId") String quotationId, @Param("status") String status, @Param("operator") String operator);

    int countSupplierAccess(@Param("tenantId") String tenantId, @Param("quotationId") String quotationId, @Param("userId") String userId);
}
