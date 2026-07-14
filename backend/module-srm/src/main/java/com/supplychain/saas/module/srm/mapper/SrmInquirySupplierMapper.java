package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.vo.SupplierVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmInquirySupplierMapper {

    List<SupplierVO> selectByInquiry(@Param("tenantId") String tenantId, @Param("inquiryId") String inquiryId, @Param("userId") String userId, @Param("supplierScoped") Boolean supplierScoped);

    int clearSuppliers(@Param("tenantId") String tenantId, @Param("inquiryId") String inquiryId, @Param("operator") String operator);

    int replaceSuppliers(@Param("tenantId") String tenantId, @Param("inquiryId") String inquiryId, @Param("operator") String operator, @Param("supplierIds") List<String> supplierIds);

    int markPublished(@Param("tenantId") String tenantId, @Param("inquiryId") String inquiryId, @Param("operator") String operator);

    int countSupplierAccess(@Param("tenantId") String tenantId, @Param("inquiryId") String inquiryId, @Param("userId") String userId);
}
