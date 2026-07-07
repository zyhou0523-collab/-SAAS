package com.supplychain.saas.platform.permission.infrastructure.mapper;

import com.supplychain.saas.platform.permission.domain.entity.PlatformMenuEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface PlatformMenuMapper {

    @Select("""
        select distinct m.menu_id, m.parent_id, m.menu_name, m.path, m.module_code,
               m.permission_code, m.menu_type, m.sort_order, m.status
          from platform_menu m
          left join platform_role_menu rm on rm.menu_id = m.menu_id
          left join platform_user_role ur on ur.role_id = rm.role_id
          left join platform_user u on u.user_id = ur.user_id
         where m.status = 'ENABLED'
           and (#{username} is null or u.username = #{username} or m.menu_type = 'GROUP')
           and (#{tenantId} is null or not exists (
                select 1 from platform_tenant_menu tm
                 where tm.menu_id = m.menu_id and tm.tenant_id = #{tenantId} and tm.enabled = 0
           ))
         order by m.sort_order, m.menu_id
        """)
    List<PlatformMenuEntity> selectVisibleMenus(
        @Param("tenantId") String tenantId,
        @Param("username") String username
    );
}
