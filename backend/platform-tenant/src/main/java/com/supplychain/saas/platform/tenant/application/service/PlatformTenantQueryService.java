package com.supplychain.saas.platform.tenant.application.service;

import com.supplychain.saas.platform.tenant.domain.entity.PlatformPackageEntity;
import com.supplychain.saas.platform.tenant.domain.entity.PlatformTenantEntity;
import com.supplychain.saas.platform.tenant.domain.entity.PlatformTenantModuleEntity;
import java.util.List;

public interface PlatformTenantQueryService {

    List<PlatformTenantEntity> listTenants(String tenantId);

    List<PlatformPackageEntity> listPackages();

    List<PlatformTenantModuleEntity> listTenantModules(String tenantId);
}
