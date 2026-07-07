package com.supplychain.saas.platform.permission.infrastructure.mapper;

import com.supplychain.saas.platform.permission.domain.entity.PlatformRoleEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface PlatformRoleMapper {

    @Select("""
        select role_id, tenant_id, role_code, role_name, data_scope, status
          from platform_role
         where (#{tenantId} is null and tenant_id is null) or tenant_id = #{tenantId}
         order by role_code
        """)
    List<PlatformRoleEntity> selectByTenantId(@Param("tenantId") String tenantId);
}
