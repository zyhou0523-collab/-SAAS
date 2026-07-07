package com.supplychain.saas.platform.mdm.infrastructure.mapper;

import com.supplychain.saas.platform.mdm.domain.entity.MdmRuleEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface MdmRuleMapper {

    @Select("""
        select rule_id, tenant_id, 'BARCODE' as rule_type, rule_code, rule_name,
               sample_code, status
          from mdm_barcode_rule
         where tenant_id = #{tenantId}
        union all
        select rule_id, tenant_id, 'SN' as rule_type, rule_code, rule_name,
               sample_sn as sample_code, status
          from mdm_sn_rule
         where tenant_id = #{tenantId}
        union all
        select rule_id, tenant_id, 'BATCH' as rule_type, rule_code, rule_name,
               sample_batch_no as sample_code, status
          from mdm_batch_rule
         where tenant_id = #{tenantId}
         order by rule_type, rule_code
        """)
    List<MdmRuleEntity> selectByTenantId(@Param("tenantId") String tenantId);
}
