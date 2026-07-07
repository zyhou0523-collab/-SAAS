package com.supplychain.saas.platform.permission.application.service;

import com.supplychain.saas.platform.permission.domain.entity.PlatformMenuEntity;
import com.supplychain.saas.platform.permission.domain.entity.PlatformOrganizationEntity;
import com.supplychain.saas.platform.permission.domain.entity.PlatformRoleEntity;
import java.util.List;

public interface PlatformPermissionQueryService {

    List<PlatformOrganizationEntity> listOrganizations(String tenantId);

    List<PlatformRoleEntity> listRoles(String tenantId);

    List<PlatformMenuEntity> listMenus(String tenantId, String username);
}
