package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.InquiryQueryDTO;
import com.supplychain.saas.module.srm.dto.InquirySaveDTO;
import com.supplychain.saas.module.srm.vo.InquiryVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmInquiryMapper {

    List<InquiryVO> selectList(@Param("query") InquiryQueryDTO query);

    List<InquiryVO> selectPage(@Param("query") InquiryQueryDTO query, @Param("offset") int offset, @Param("limit") int limit);

    long countList(@Param("query") InquiryQueryDTO query);

    InquiryVO selectDetail(@Param("query") InquiryQueryDTO query);

    int insertInquiry(@Param("tenantId") String tenantId, @Param("operator") String operator, @Param("request") InquirySaveDTO request);

    int updateInquiry(@Param("tenantId") String tenantId, @Param("inquiryId") String inquiryId, @Param("operator") String operator, @Param("request") InquirySaveDTO request);

    int updateStatus(@Param("tenantId") String tenantId, @Param("inquiryId") String inquiryId, @Param("status") String status, @Param("operator") String operator);
}
