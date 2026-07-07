package com.supplychain.saas.platform.auth.infrastructure.mapper;

import com.supplychain.saas.platform.auth.domain.entity.PlatformUserEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface PlatformUserMapper {

    @Select("""
        select user_id, tenant_id, tenant_code, username, password_hash, display_name,
               user_type, org_id, data_scope, status
          from platform_user
         where username = #{username}
        """)
    PlatformUserEntity selectByUsername(@Param("username") String username);

    @Select("""
        select user_id, tenant_id, tenant_code, username, password_hash, display_name,
               user_type, org_id, data_scope, status
          from platform_user
         where (#{tenantId} is null or tenant_id = #{tenantId})
         order by create_time desc
        """)
    List<PlatformUserEntity> selectUsers(@Param("tenantId") String tenantId);
}
