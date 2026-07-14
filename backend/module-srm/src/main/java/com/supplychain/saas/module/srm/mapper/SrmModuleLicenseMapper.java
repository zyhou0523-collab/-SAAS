package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.vo.SrmFeaturePermissionVO;
import com.supplychain.saas.module.srm.vo.SrmModuleLicenseVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface SrmModuleLicenseMapper {

    @Select("""
        select t.tenant_id as tenantId, t.tenant_code as tenantCode, t.package_id as packageId,
               p.package_name as packageName, tm.module_code as moduleCode, m.module_name as moduleName,
               tm.enabled as enabled, tm.expire_time as expireTime, tm.remark as remark
        from platform_tenant t
        left join platform_package p on p.package_id = t.package_id
        left join platform_tenant_module tm on tm.tenant_id = t.tenant_id and tm.module_code = 'SRM'
        left join platform_module m on m.module_code = 'SRM'
        where t.tenant_id = #{tenantId}
        limit 1
        """)
    SrmModuleLicenseVO selectCurrent(@Param("tenantId") String tenantId);

    @Select("""
        select featureCode, featureName, packageTier,
               case
                 when packageRank >= requiredRank and srmEnabled = 1 then true
                 else false
               end as enabled,
               limitation,
               remark
        from (
          select f.feature_code as featureCode, f.feature_name as featureName, f.package_tier as packageTier,
                 f.required_rank as requiredRank, f.limitation, f.remark,
                 case coalesce(t.package_id, '')
                   when 'BASIC' then 1
                   when 'PRO' then 2
                   when 'FLAGSHIP' then 3
                   when 'ENTERPRISE' then 3
                   else 0
                 end as packageRank,
                 coalesce(tm.enabled, 0) as srmEnabled
          from platform_tenant t
          left join platform_tenant_module tm on tm.tenant_id = t.tenant_id and tm.module_code = 'SRM'
          join (
            select 'SUPPLIER_PROFILE' feature_code, '供应商档案' feature_name, 'BASIC' package_tier, 1 required_rank, '供应商基础档案、准入状态和联系人' limitation, '基础版功能' remark
            union all select 'PURCHASE_ORDER', '采购订单与供应商确认', 'BASIC', 1, '采购订单列表、确认状态和交付进度', '基础版功能'
            union all select 'SUPPLIER_PORTAL_BASIC', '供应商门户基础功能', 'BASIC', 1, '门户首页、待办、企业信息和资质信息', '基础版功能'
            union all select 'SOURCING', '询报价', 'PRO', 2, '询价、报价和价格对比查看', '专业版功能'
            union all select 'DELIVERY_NOTICE', '送货通知', 'PRO', 2, 'ASN/送货通知和交付协同', '专业版功能'
            union all select 'FULFILLMENT_RECONCILIATION', '履约反馈与对账单', 'PRO', 2, '履约结果、异常和对账单', '专业版功能'
            union all select 'INVOICE', '发票登记', 'FLAGSHIP', 3, '发票登记、ERP/SAP 字段预留', '旗舰版功能'
            union all select 'STANDARD_INTEGRATION', '标准接口', 'FLAGSHIP', 3, '通过集成中心与外部系统交互', '旗舰版功能'
            union all select 'SUPPLIER_QC_RESERVED', '供应商质量协同预留', 'FLAGSHIP', 3, '供应商质量协同扩展权限预留', '旗舰版功能'
          ) f
          where t.tenant_id = #{tenantId}
        ) feature_scope
        order by requiredRank, featureCode
        """)
    List<SrmFeaturePermissionVO> selectFeatures(@Param("tenantId") String tenantId);
}
