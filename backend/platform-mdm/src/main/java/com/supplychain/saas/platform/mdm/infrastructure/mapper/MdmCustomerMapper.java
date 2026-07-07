package com.supplychain.saas.platform.mdm.infrastructure.mapper;

import com.supplychain.saas.platform.mdm.domain.entity.MdmCustomerEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface MdmCustomerMapper {

    @Select("""
        select customer_id, tenant_id, customer_code, customer_name, customer_type,
               vmi_flag, status
          from mdm_customer
         where tenant_id = #{tenantId}
         order by customer_code
        """)
    List<MdmCustomerEntity> selectByTenantId(@Param("tenantId") String tenantId);
}
