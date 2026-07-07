package com.supplychain.saas.platform.mdm.infrastructure.mapper;

import com.supplychain.saas.platform.mdm.domain.entity.MdmWarehouseAreaEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface MdmWarehouseAreaMapper {

    @Select("""
        select area_id, tenant_id, warehouse_id, area_code, area_name, area_type, status
          from mdm_warehouse_area
         where tenant_id = #{tenantId}
         order by warehouse_id, area_code
        """)
    List<MdmWarehouseAreaEntity> selectByTenantId(@Param("tenantId") String tenantId);
}
