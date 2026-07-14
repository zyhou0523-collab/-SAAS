package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.vo.SupplierPortalProfileVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalQualificationVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalTodoVO;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface SrmSupplierPortalMapper {

    @Select("""
        select distinct su.supplier_id
        from srm_supplier_user su
        where su.tenant_id = #{tenantId}
          and su.status = 'ENABLED'
          and su.del_flag = '0'
          and (
            (#{userId} is not null and su.user_id = #{userId})
            or (#{username} is not null and su.username = #{username})
          )
        order by su.supplier_id
        """)
    List<String> selectSupplierIds(@Param("tenantId") String tenantId, @Param("userId") String userId, @Param("username") String username);

    @Select("""
        select distinct coalesce(m.supplier_name, su.supplier_id)
        from srm_supplier_user su
        left join mdm_supplier m on m.tenant_id = su.tenant_id and m.supplier_id = su.supplier_id and m.del_flag = '0'
        where su.tenant_id = #{tenantId}
          and su.status = 'ENABLED'
          and su.del_flag = '0'
          and (
            (#{userId} is not null and su.user_id = #{userId})
            or (#{username} is not null and su.username = #{username})
          )
        order by coalesce(m.supplier_name, su.supplier_id)
        """)
    List<String> selectSupplierNames(@Param("tenantId") String tenantId, @Param("userId") String userId, @Param("username") String username);

    @Select("""
        select
          (select count(1)
             from srm_inquiry_supplier isup
            where isup.tenant_id = #{tenantId}
              and isup.del_flag = '0'
              and isup.quote_status in ('NOT_STARTED', 'NOT_ACCEPTED', 'IN_PROGRESS')
              and exists (
                select 1 from srm_supplier_user su
                 where su.tenant_id = isup.tenant_id and su.supplier_id = isup.supplier_id
                   and su.status = 'ENABLED' and su.del_flag = '0'
                   and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username}))
              )) as pendingInquiryQuoteCount,
          (select count(1)
             from srm_purchase_order po
            where po.tenant_id = #{tenantId}
              and po.del_flag = '0'
              and (po.confirm_status in ('PENDING', 'PENDING_CONFIRM') or po.po_status in ('PENDING_CONFIRM', 'SUPPLIER_CONFIRMING'))
              and exists (
                select 1 from srm_supplier_user su
                 where su.tenant_id = po.tenant_id and su.supplier_id = po.supplier_id
                   and su.status = 'ENABLED' and su.del_flag = '0'
                   and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username}))
              )) as pendingOrderConfirmCount,
          (select count(1)
             from srm_quotation q
            where q.tenant_id = #{tenantId}
              and q.del_flag = '0'
              and exists (
                select 1 from srm_supplier_user su
                 where su.tenant_id = q.tenant_id and su.supplier_id = q.supplier_id
                   and su.status = 'ENABLED' and su.del_flag = '0'
                   and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username}))
              )) as quotationCount,
          (select count(1)
             from srm_delivery_notice dn
            where dn.tenant_id = #{tenantId}
              and dn.del_flag = '0'
              and exists (
                select 1 from srm_supplier_user su
                 where su.tenant_id = dn.tenant_id and su.supplier_id = dn.supplier_id
                   and su.status = 'ENABLED' and su.del_flag = '0'
                   and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username}))
              )) as deliveryNoticeCount,
          (select count(1)
             from srm_fulfillment_result fr
            where fr.tenant_id = #{tenantId}
              and fr.del_flag = '0'
              and exists (
                select 1 from srm_supplier_user su
                 where su.tenant_id = fr.tenant_id and su.supplier_id = fr.supplier_id
                   and su.status = 'ENABLED' and su.del_flag = '0'
                   and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username}))
              )) as fulfillmentResultCount,
          (select count(1)
             from srm_reconciliation r
            where r.tenant_id = #{tenantId}
              and r.del_flag = '0'
              and exists (
                select 1 from srm_supplier_user su
                 where su.tenant_id = r.tenant_id and su.supplier_id = r.supplier_id
                   and su.status = 'ENABLED' and su.del_flag = '0'
                   and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username}))
              )) as reconciliationCount,
          (select count(1)
             from srm_invoice i
            where i.tenant_id = #{tenantId}
              and i.del_flag = '0'
              and exists (
                select 1 from srm_supplier_user su
                 where su.tenant_id = i.tenant_id and su.supplier_id = i.supplier_id
                   and su.status = 'ENABLED' and su.del_flag = '0'
                   and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username}))
              )) as invoiceCount,
          (
            (select count(1)
               from srm_delivery_notice dn
              where dn.tenant_id = #{tenantId}
                and dn.del_flag = '0'
                and dn.integration_status in ('SYNC_FAILED', 'EXTERNAL_RECEIVE_FAILED')
                and exists (
                  select 1 from srm_supplier_user su
                   where su.tenant_id = dn.tenant_id and su.supplier_id = dn.supplier_id
                     and su.status = 'ENABLED' and su.del_flag = '0'
                     and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username}))
                ))
            +
            (select count(1)
               from srm_fulfillment_result fr
              where fr.tenant_id = #{tenantId}
                and fr.del_flag = '0'
                and fr.total_exception_qty > 0
                and exists (
                  select 1 from srm_supplier_user su
                   where su.tenant_id = fr.tenant_id and su.supplier_id = fr.supplier_id
                     and su.status = 'ENABLED' and su.del_flag = '0'
                     and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username}))
                ))
          ) as alertCount
        """)
    Map<String, Object> selectDashboardCounts(@Param("tenantId") String tenantId, @Param("userId") String userId, @Param("username") String username);

    @Select("""
        select *
        from (
          select concat('INQ-', isup.inquiry_supplier_id) as todoId, isup.tenant_id as tenantId, isup.supplier_id as supplierId,
                 'INQUIRY_QUOTE' as todoType, concat('待报价询价：', i.inquiry_no) as todoTitle,
                 cast(i.inquiry_id as char) as businessId, i.inquiry_no as businessNo, isup.quote_status as status,
                 'MEDIUM' as severity, isup.quote_deadline as dueDate, isup.create_time as createTime
            from srm_inquiry_supplier isup
            join srm_inquiry i on i.tenant_id = isup.tenant_id and i.inquiry_id = isup.inquiry_id and i.del_flag = '0'
           where isup.tenant_id = #{tenantId}
             and isup.del_flag = '0'
             and isup.quote_status in ('NOT_STARTED', 'NOT_ACCEPTED', 'IN_PROGRESS')
             and exists (select 1 from srm_supplier_user su where su.tenant_id = isup.tenant_id and su.supplier_id = isup.supplier_id and su.status = 'ENABLED' and su.del_flag = '0' and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username})))
          union all
          select concat('PO-', po.purchase_order_id) as todoId, po.tenant_id as tenantId, po.supplier_id as supplierId,
                 'ORDER_CONFIRM' as todoType, concat('待确认采购订单：', po.po_no) as todoTitle,
                 cast(po.purchase_order_id as char) as businessId, po.po_no as businessNo, po.confirm_status as status,
                 'HIGH' as severity, po.required_delivery_date as dueDate, po.create_time as createTime
            from srm_purchase_order po
           where po.tenant_id = #{tenantId}
             and po.del_flag = '0'
             and (po.confirm_status in ('PENDING', 'PENDING_CONFIRM') or po.po_status in ('PENDING_CONFIRM', 'SUPPLIER_CONFIRMING'))
             and exists (select 1 from srm_supplier_user su where su.tenant_id = po.tenant_id and su.supplier_id = po.supplier_id and su.status = 'ENABLED' and su.del_flag = '0' and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username})))
          union all
          select concat('REC-', r.reconciliation_id) as todoId, r.tenant_id as tenantId, r.supplier_id as supplierId,
                 'RECONCILIATION_CONFIRM' as todoType, concat('待确认对账单：', r.reconciliation_no) as todoTitle,
                 cast(r.reconciliation_id as char) as businessId, r.reconciliation_no as businessNo, r.reconciliation_status as status,
                 'MEDIUM' as severity, null as dueDate, r.create_time as createTime
            from srm_reconciliation r
           where r.tenant_id = #{tenantId}
             and r.del_flag = '0'
             and r.reconciliation_status in ('PENDING_SUPPLIER_CONFIRM', 'SUPPLIER_CONFIRMING')
             and exists (select 1 from srm_supplier_user su where su.tenant_id = r.tenant_id and su.supplier_id = r.supplier_id and su.status = 'ENABLED' and su.del_flag = '0' and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username})))
        ) t
        order by t.createTime desc
        limit #{limit}
        """)
    List<SupplierPortalTodoVO> selectTodos(@Param("tenantId") String tenantId, @Param("userId") String userId, @Param("username") String username, @Param("limit") int limit);

    @Select("""
        select
          p.tenant_id as tenantId, p.supplier_id as supplierId, m.supplier_code as supplierCode,
          m.supplier_name as supplierName, m.supplier_type as supplierType,
          p.admission_status as admissionStatus, p.cooperation_status as cooperationStatus,
          p.supplier_category as supplierCategory, p.purchase_category as purchaseCategory,
          p.qualification_status as qualificationStatus, p.payment_term as paymentTerm,
          p.payment_method as paymentMethod, p.cooperation_scope as cooperationScope,
          p.risk_level as riskLevel, p.status, p.remark
        from srm_supplier_profile p
        left join mdm_supplier m on m.tenant_id = p.tenant_id and m.supplier_id = p.supplier_id and m.del_flag = '0'
        where p.tenant_id = #{tenantId}
          and p.del_flag = '0'
          and exists (select 1 from srm_supplier_user su where su.tenant_id = p.tenant_id and su.supplier_id = p.supplier_id and su.status = 'ENABLED' and su.del_flag = '0' and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username})))
        order by p.profile_id
        limit 1
        """)
    SupplierPortalProfileVO selectProfile(@Param("tenantId") String tenantId, @Param("userId") String userId, @Param("username") String username);

    @Select("""
        select q.qualification_id as qualificationId, q.tenant_id as tenantId, q.supplier_id as supplierId,
               q.qualification_name as qualificationName, q.qualification_status as qualificationStatus,
               q.file_id as fileId, q.file_name as fileName, q.expire_date as expireDate, q.reviewer, q.remark
        from srm_supplier_qualification q
        where q.tenant_id = #{tenantId}
          and q.del_flag = '0'
          and exists (select 1 from srm_supplier_user su where su.tenant_id = q.tenant_id and su.supplier_id = q.supplier_id and su.status = 'ENABLED' and su.del_flag = '0' and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username})))
        order by q.expire_date asc, q.qualification_id desc
        limit #{limit} offset #{offset}
        """)
    List<SupplierPortalQualificationVO> selectQualifications(@Param("tenantId") String tenantId, @Param("userId") String userId, @Param("username") String username, @Param("offset") int offset, @Param("limit") int limit);

    @Select("""
        select count(1)
        from srm_supplier_qualification q
        where q.tenant_id = #{tenantId}
          and q.del_flag = '0'
          and exists (select 1 from srm_supplier_user su where su.tenant_id = q.tenant_id and su.supplier_id = q.supplier_id and su.status = 'ENABLED' and su.del_flag = '0' and ((#{userId} is not null and su.user_id = #{userId}) or (#{username} is not null and su.username = #{username})))
        """)
    long countQualifications(@Param("tenantId") String tenantId, @Param("userId") String userId, @Param("username") String username);
}
