package com.supplychain.saas.platform.mdm.infrastructure.mapper;

import com.supplychain.saas.platform.mdm.domain.entity.MdmMaterialEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface MdmMaterialMapper {

    @Select("""
        select material_id, tenant_id, material_code, material_name, product_code,
               unit_code, manage_sn_flag, manage_batch_flag, sap_plant,
               sap_storage_location, status
          from mdm_material
         where tenant_id = #{tenantId}
         order by material_code
        """)
    List<MdmMaterialEntity> selectByTenantId(@Param("tenantId") String tenantId);
}
