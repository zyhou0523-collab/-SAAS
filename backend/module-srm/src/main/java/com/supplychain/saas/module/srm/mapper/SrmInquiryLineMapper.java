package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.InquiryLineVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmInquiryLineMapper {

    List<InquiryLineVO> selectByInquiry(@Param("tenantId") String tenantId, @Param("inquiryId") String inquiryId);

    int clearLines(@Param("tenantId") String tenantId, @Param("inquiryId") String inquiryId, @Param("operator") String operator);

    int replaceLines(@Param("tenantId") String tenantId, @Param("inquiryId") String inquiryId, @Param("operator") String operator, @Param("lines") List<InquiryLineVO> lines);
}
