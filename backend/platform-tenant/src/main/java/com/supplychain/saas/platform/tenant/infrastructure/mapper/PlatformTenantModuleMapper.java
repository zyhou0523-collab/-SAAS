package com.supplychain.saas.platform.tenant.infrastructure.mapper;

import com.supplychain.saas.platform.tenant.domain.entity.PlatformTenantModuleEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface PlatformTenantModuleMapper {

    @Select("""
        select tenant_id, module_code, enabled, expire_time, remark
          from platform_tenant_module
         where tenant_id = #{tenantId}
         order by module_code
        """)
    List<PlatformTenantModuleEntity> selectByTenantId(@Param("tenantId") String tenantId);
}
