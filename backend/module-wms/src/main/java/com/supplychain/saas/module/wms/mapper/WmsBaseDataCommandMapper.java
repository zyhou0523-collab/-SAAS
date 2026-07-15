package com.supplychain.saas.module.wms.mapper;

import com.supplychain.saas.module.wms.dto.WmsAreaUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsLocationUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsWarehouseUpsertRequest;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;

@Mapper
public interface WmsBaseDataCommandMapper {

    @Insert("""
        INSERT INTO wms_warehouse
          (tenant_id, mdm_warehouse_id, warehouse_code, warehouse_name, warehouse_type, status, create_by, remark)
        VALUES
          (#{tenantId}, #{request.mdmWarehouseId}, #{request.warehouseCode}, #{request.warehouseName}, #{request.warehouseType}, 'ENABLED', 'stage6.5', #{request.remark})
        """)
    int insertWarehouse(@Param("tenantId") String tenantId, @Param("request") WmsWarehouseUpsertRequest request);

    @Update("""
        UPDATE wms_warehouse
        SET mdm_warehouse_id = #{request.mdmWarehouseId},
            warehouse_name = #{request.warehouseName},
            warehouse_type = #{request.warehouseType},
            update_by = 'stage6.5',
            remark = #{request.remark}
        WHERE tenant_id = #{tenantId}
          AND del_flag = '0'
          AND (CAST(warehouse_id AS CHAR) = #{id} OR warehouse_code = #{id})
        """)
    int updateWarehouse(@Param("tenantId") String tenantId, @Param("id") String id, @Param("request") WmsWarehouseUpsertRequest request);

    @Update("""
        UPDATE wms_warehouse
        SET status = #{status}, update_by = 'stage6.5'
        WHERE tenant_id = #{tenantId}
          AND del_flag = '0'
          AND (CAST(warehouse_id AS CHAR) = #{id} OR warehouse_code = #{id})
        """)
    int updateWarehouseStatus(@Param("tenantId") String tenantId, @Param("id") String id, @Param("status") String status);

    @Select("""
        SELECT COUNT(1)
        FROM wms_area
        WHERE tenant_id = #{tenantId}
          AND del_flag = '0'
          AND status = 'ENABLED'
          AND (CAST(warehouse_id AS CHAR) = #{id} OR warehouse_code = #{id})
        """)
    int countEnabledAreas(@Param("tenantId") String tenantId, @Param("id") String id);

    @Insert("""
        INSERT INTO wms_area
          (tenant_id, warehouse_id, warehouse_code, area_code, area_name, area_type, status, create_by, remark)
        VALUES
          (#{tenantId}, #{request.warehouseId}, #{request.warehouseCode}, #{request.areaCode}, #{request.areaName}, #{request.areaType}, 'ENABLED', 'stage6.5', #{request.remark})
        """)
    int insertArea(@Param("tenantId") String tenantId, @Param("request") WmsAreaUpsertRequest request);

    @Update("""
        UPDATE wms_area
        SET warehouse_id = #{request.warehouseId},
            warehouse_code = #{request.warehouseCode},
            area_name = #{request.areaName},
            area_type = #{request.areaType},
            update_by = 'stage6.5',
            remark = #{request.remark}
        WHERE tenant_id = #{tenantId}
          AND del_flag = '0'
          AND (CAST(area_id AS CHAR) = #{id} OR area_code = #{id})
        """)
    int updateArea(@Param("tenantId") String tenantId, @Param("id") String id, @Param("request") WmsAreaUpsertRequest request);

    @Update("""
        UPDATE wms_area
        SET status = #{status}, update_by = 'stage6.5'
        WHERE tenant_id = #{tenantId}
          AND del_flag = '0'
          AND (CAST(area_id AS CHAR) = #{id} OR area_code = #{id})
        """)
    int updateAreaStatus(@Param("tenantId") String tenantId, @Param("id") String id, @Param("status") String status);

    @Select("""
        SELECT COUNT(1)
        FROM wms_location
        WHERE tenant_id = #{tenantId}
          AND del_flag = '0'
          AND status = 'ENABLED'
          AND (CAST(area_id AS CHAR) = #{id} OR area_code = #{id})
        """)
    int countEnabledLocations(@Param("tenantId") String tenantId, @Param("id") String id);

    @Insert("""
        INSERT INTO wms_location
          (tenant_id, warehouse_id, area_id, warehouse_code, area_code, location_code, location_name, location_type, frozen_flag, status, create_by, remark)
        VALUES
          (#{tenantId}, #{request.warehouseId}, #{request.areaId}, #{request.warehouseCode}, #{request.areaCode}, #{request.locationCode}, #{request.locationName}, #{request.locationType}, 0, 'ENABLED', 'stage6.5', #{request.remark})
        """)
    int insertLocation(@Param("tenantId") String tenantId, @Param("request") WmsLocationUpsertRequest request);

    @Update("""
        UPDATE wms_location
        SET warehouse_id = #{request.warehouseId},
            area_id = #{request.areaId},
            warehouse_code = #{request.warehouseCode},
            area_code = #{request.areaCode},
            location_name = #{request.locationName},
            location_type = #{request.locationType},
            update_by = 'stage6.5',
            remark = #{request.remark}
        WHERE tenant_id = #{tenantId}
          AND del_flag = '0'
          AND (CAST(location_id AS CHAR) = #{id} OR location_code = #{id})
        """)
    int updateLocation(@Param("tenantId") String tenantId, @Param("id") String id, @Param("request") WmsLocationUpsertRequest request);

    @Update("""
        UPDATE wms_location
        SET status = #{status}, update_by = 'stage6.5'
        WHERE tenant_id = #{tenantId}
          AND del_flag = '0'
          AND (CAST(location_id AS CHAR) = #{id} OR location_code = #{id})
        """)
    int updateLocationStatus(@Param("tenantId") String tenantId, @Param("id") String id, @Param("status") String status);
}
