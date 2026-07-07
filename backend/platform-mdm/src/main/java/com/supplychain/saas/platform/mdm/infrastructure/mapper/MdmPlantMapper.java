package com.supplychain.saas.platform.mdm.infrastructure.mapper;

import com.supplychain.saas.platform.mdm.domain.entity.MdmPlantEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface MdmPlantMapper {

    @Select("""
        select plant_id, tenant_id, plant_code, plant_name, sap_plant_code, status
          from mdm_plant
         where tenant_id = #{tenantId}
         order by plant_code
        """)
    List<MdmPlantEntity> selectByTenantId(@Param("tenantId") String tenantId);
}
