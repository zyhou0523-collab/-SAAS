package com.supplychain.saas.platform.mdm.infrastructure.mapper;

import com.supplychain.saas.platform.mdm.domain.entity.MdmWarehouseEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface MdmWarehouseMapper {

    @Select("""
        select warehouse_id, tenant_id, warehouse_code, warehouse_name, warehouse_type,
               plant_id, sap_plant_code, sap_storage_location, status
          from mdm_warehouse
         where tenant_id = #{tenantId}
         order by warehouse_code
        """)
    List<MdmWarehouseEntity> selectByTenantId(@Param("tenantId") String tenantId);
}
