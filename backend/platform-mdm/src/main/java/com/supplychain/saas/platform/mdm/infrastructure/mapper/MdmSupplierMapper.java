package com.supplychain.saas.platform.mdm.infrastructure.mapper;

import com.supplychain.saas.platform.mdm.domain.entity.MdmSupplierEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface MdmSupplierMapper {

    @Select("""
        select supplier_id, tenant_id, supplier_code, supplier_name, supplier_type,
               vmi_flag, status
          from mdm_supplier
         where tenant_id = #{tenantId}
         order by supplier_code
        """)
    List<MdmSupplierEntity> selectByTenantId(@Param("tenantId") String tenantId);
}
