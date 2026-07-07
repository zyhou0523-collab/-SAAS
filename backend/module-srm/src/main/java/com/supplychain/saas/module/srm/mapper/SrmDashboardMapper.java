package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.DashboardQueryDTO;
import com.supplychain.saas.module.srm.vo.DashboardAlertVO;
import com.supplychain.saas.module.srm.vo.DashboardRecentDeliveryVO;
import com.supplychain.saas.module.srm.vo.DashboardRecentOrderVO;
import com.supplychain.saas.module.srm.vo.DashboardStatusVO;
import com.supplychain.saas.module.srm.vo.DashboardSummaryVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface SrmDashboardMapper {

    @Select("""
        select
          #{query.tenantId} as tenantId,
          coalesce(max(case when metric_key = 'pending_order_confirm_count' then metric_value_decimal end), 0) as pendingOrderConfirmCount,
          coalesce(max(case when metric_key = 'pending_inquiry_quote_count' then metric_value_decimal end), 0) as pendingInquiryQuoteCount,
          coalesce(max(case when metric_key = 'pending_delivery_order_count' then metric_value_decimal end), 0) as pendingDeliveryOrderCount,
          coalesce(max(case when metric_key = 'pending_wms_sync_count' then metric_value_decimal end), 0) as pendingWmsSyncCount,
          coalesce(max(case when metric_key = 'pending_reconciliation_count' then metric_value_decimal end), 0) as pendingReconciliationCount,
          coalesce(max(case when metric_key = 'abnormal_receipt_count' then metric_value_decimal end), 0) as abnormalReceiptCount,
          coalesce(max(case when metric_key = 'supplier_count' then metric_value_decimal end), 0) as supplierCount,
          coalesce(max(case when metric_key = 'monthly_po_amount' then metric_value_decimal end), 0) as monthlyPoAmount
        from srm_dashboard_metric_demo
        where tenant_id = #{query.tenantId}
          and metric_type = 'SUMMARY'
          and del_flag = '0'
          and (#{query.supplierId} is null or supplier_id is null or supplier_id = #{query.supplierId})
        """)
    DashboardSummaryVO selectSummary(@Param("query") DashboardQueryDTO query);

    @Select("""
        select
          status_code as statusCode,
          status_label as statusName,
          cast(metric_value_decimal as signed) as count
        from srm_dashboard_metric_demo
        where tenant_id = #{query.tenantId}
          and metric_type = #{metricType}
          and del_flag = '0'
          and (#{query.supplierId} is null or supplier_id is null or supplier_id = #{query.supplierId})
        order by sort_order asc, metric_id asc
        """)
    List<DashboardStatusVO> selectStatusMetrics(@Param("query") DashboardQueryDTO query, @Param("metricType") String metricType);

    @Select("""
        select
          document_no as orderNo,
          supplier_name as supplierName,
          amount,
          status_code as status,
          secondary_status_code as confirmStatus,
          date_format(biz_date, '%Y-%m-%d') as deliveryDate
        from srm_dashboard_metric_demo
        where tenant_id = #{query.tenantId}
          and metric_type = 'RECENT_ORDER'
          and del_flag = '0'
          and (#{query.supplierId} is null or supplier_id = #{query.supplierId})
        order by biz_date desc, metric_id desc
        limit 10
        """)
    List<DashboardRecentOrderVO> selectRecentOrders(@Param("query") DashboardQueryDTO query);

    @Select("""
        select
          document_no as deliveryNo,
          ref_document_no as orderNo,
          supplier_name as supplierName,
          date_format(biz_time, '%Y-%m-%d %H:%i') as expectedArrivalTime,
          status_code as status,
          secondary_status_code as wmsSyncStatus
        from srm_dashboard_metric_demo
        where tenant_id = #{query.tenantId}
          and metric_type = 'RECENT_DELIVERY'
          and del_flag = '0'
          and (#{query.supplierId} is null or supplier_id = #{query.supplierId})
        order by biz_time desc, metric_id desc
        limit 10
        """)
    List<DashboardRecentDeliveryVO> selectRecentDeliveries(@Param("query") DashboardQueryDTO query);

    @Select("""
        select
          status_code as alertType,
          severity,
          title,
          owner,
          date_format(biz_time, '%Y-%m-%d %H:%i') as createdAt
        from srm_dashboard_metric_demo
        where tenant_id = #{query.tenantId}
          and metric_type = 'ALERT'
          and del_flag = '0'
          and (#{query.supplierId} is null or supplier_id = #{query.supplierId})
        order by sort_order asc, biz_time desc
        limit 20
        """)
    List<DashboardAlertVO> selectAlerts(@Param("query") DashboardQueryDTO query);
}
