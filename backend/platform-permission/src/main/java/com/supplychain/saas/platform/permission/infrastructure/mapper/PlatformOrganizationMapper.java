package com.supplychain.saas.platform.permission.infrastructure.mapper;

import com.supplychain.saas.platform.permission.domain.entity.PlatformOrganizationEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface PlatformOrganizationMapper {

    @Select("""
        select org_id, tenant_id, org_name, parent_id, status
          from platform_org
         where tenant_id = #{tenantId}
         order by parent_id, org_id
        """)
    List<PlatformOrganizationEntity> selectByTenantId(@Param("tenantId") String tenantId);
}
