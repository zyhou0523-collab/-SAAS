package com.supplychain.saas.module.wms.mapper;

import com.supplychain.saas.module.wms.dto.WmsInboundDraftRequest;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;

@Mapper
public interface WmsInboundDraftCommandMapper {

    @Select("""
        SELECT inbound_order_id
        FROM wms_inbound_order
        WHERE tenant_id = #{tenantId}
          AND del_flag = '0'
          AND source_module = #{sourceModule}
          AND source_business_no = #{sourceBusinessNo}
          AND inbound_status IN ('DRAFT', 'RELEASED')
        ORDER BY inbound_order_id DESC
        LIMIT 1
        """)
    Long findActiveBySource(@Param("tenantId") String tenantId, @Param("sourceModule") String sourceModule, @Param("sourceBusinessNo") String sourceBusinessNo);

    @Select("""
        SELECT inbound_order_no
        FROM wms_inbound_order
        WHERE tenant_id = #{tenantId}
          AND inbound_order_id = #{id}
          AND del_flag = '0'
        """)
    String findNoById(@Param("tenantId") String tenantId, @Param("id") Long id);

    @Insert("""
        INSERT INTO wms_inbound_order
          (tenant_id, inbound_order_no, source_module, source_system, source_business_id, source_business_no, supplier_id,
           supplier_code, warehouse_id, warehouse_code, inbound_type, inbound_status, expected_arrival_time, create_by, remark)
        VALUES
          (#{tenantId}, #{request.inboundOrderNo}, #{request.sourceModule}, #{request.sourceSystem}, #{request.sourceBusinessId},
           #{request.sourceBusinessNo}, #{request.supplierId}, #{request.supplierCode}, #{request.warehouseId}, #{request.warehouseCode},
           #{request.inboundType}, 'DRAFT', #{request.expectedArrivalDate}, 'stage6.5', #{request.remark})
        """)
    int insertHeader(@Param("tenantId") String tenantId, @Param("request") WmsInboundDraftRequest request);

    @Select("""
        SELECT inbound_order_id
        FROM wms_inbound_order
        WHERE tenant_id = #{tenantId}
          AND inbound_order_no = #{inboundOrderNo}
          AND del_flag = '0'
        ORDER BY inbound_order_id DESC
        LIMIT 1
        """)
    Long findIdByNo(@Param("tenantId") String tenantId, @Param("inboundOrderNo") String inboundOrderNo);

    @Update("""
        UPDATE wms_inbound_order
        SET source_module = #{request.sourceModule},
            source_system = #{request.sourceSystem},
            source_business_id = #{request.sourceBusinessId},
            source_business_no = #{request.sourceBusinessNo},
            supplier_id = #{request.supplierId},
            supplier_code = #{request.supplierCode},
            warehouse_id = #{request.warehouseId},
            warehouse_code = #{request.warehouseCode},
            inbound_type = #{request.inboundType},
            expected_arrival_time = #{request.expectedArrivalDate},
            update_by = 'stage6.5',
            remark = #{request.remark}
        WHERE tenant_id = #{tenantId}
          AND del_flag = '0'
          AND inbound_status = 'DRAFT'
          AND (CAST(inbound_order_id AS CHAR) = #{id} OR inbound_order_no = #{id})
        """)
    int updateHeader(@Param("tenantId") String tenantId, @Param("id") String id, @Param("request") WmsInboundDraftRequest request);

    @Select("""
        SELECT inbound_order_id
        FROM wms_inbound_order
        WHERE tenant_id = #{tenantId}
          AND del_flag = '0'
          AND (CAST(inbound_order_id AS CHAR) = #{id} OR inbound_order_no = #{id})
        LIMIT 1
        """)
    Long findId(@Param("tenantId") String tenantId, @Param("id") String id);

    @Update("""
        UPDATE wms_inbound_order
        SET inbound_status = #{status}, update_by = 'stage6.5'
        WHERE tenant_id = #{tenantId}
          AND del_flag = '0'
          AND (CAST(inbound_order_id AS CHAR) = #{id} OR inbound_order_no = #{id})
        """)
    int updateStatus(@Param("tenantId") String tenantId, @Param("id") String id, @Param("status") String status);

    @Update("""
        UPDATE wms_inbound_order_line
        SET del_flag = '1', update_by = 'stage6.5'
        WHERE tenant_id = #{tenantId}
          AND inbound_order_id = #{inboundOrderId}
          AND del_flag = '0'
        """)
    int deleteLines(@Param("tenantId") String tenantId, @Param("inboundOrderId") Long inboundOrderId);

    @Insert("""
        INSERT INTO wms_inbound_order_line
          (tenant_id, inbound_order_id, line_no, material_id, material_code, material_name, unit_code, planned_qty, received_qty, line_status, create_by, remark)
        VALUES
          (#{tenantId}, #{inboundOrderId}, #{lineNo}, #{line.materialId}, #{line.materialCode}, #{line.materialName}, #{line.unitCode},
           #{line.plannedQty}, 0, #{lineStatus}, 'stage6.5', #{line.remark})
        """)
    int insertLine(
        @Param("tenantId") String tenantId,
        @Param("inboundOrderId") Long inboundOrderId,
        @Param("lineNo") int lineNo,
        @Param("lineStatus") String lineStatus,
        @Param("line") WmsInboundDraftRequest.Line line
    );
}
