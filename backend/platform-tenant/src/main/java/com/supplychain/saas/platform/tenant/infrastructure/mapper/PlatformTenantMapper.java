package com.supplychain.saas.platform.tenant.infrastructure.mapper;

import com.supplychain.saas.platform.tenant.domain.entity.PlatformTenantEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface PlatformTenantMapper {

    @Select("""
        select tenant_id, tenant_code, tenant_name, contact_name, contact_phone,
               status, package_id, expire_time, remark
          from platform_tenant
         where (#{tenantId} is null or tenant_id = #{tenantId})
         order by create_time desc
        """)
    List<PlatformTenantEntity> selectTenants(@Param("tenantId") String tenantId);
}
