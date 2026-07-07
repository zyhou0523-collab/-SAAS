package com.supplychain.saas.platform.mdm.infrastructure.mapper;

import com.supplychain.saas.platform.mdm.domain.entity.MdmWarehouseLocationEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface MdmWarehouseLocationMapper {

    @Select("""
        select location_id, tenant_id, warehouse_id, area_id, location_code,
               location_name, frozen_flag, status
          from mdm_warehouse_location
         where tenant_id = #{tenantId}
         order by warehouse_id, area_id, location_code
        """)
    List<MdmWarehouseLocationEntity> selectByTenantId(@Param("tenantId") String tenantId);
}
