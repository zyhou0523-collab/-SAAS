package com.supplychain.saas.platform.mdm.infrastructure.mapper;

import com.supplychain.saas.platform.mdm.domain.entity.MdmUnitEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface MdmUnitMapper {

    @Select("""
        select unit_id, tenant_id, unit_code, unit_name, base_unit_flag, status
          from mdm_unit
         where tenant_id = #{tenantId}
         order by unit_code
        """)
    List<MdmUnitEntity> selectByTenantId(@Param("tenantId") String tenantId);
}
