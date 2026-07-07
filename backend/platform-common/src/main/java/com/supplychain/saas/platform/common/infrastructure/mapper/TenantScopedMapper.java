package com.supplychain.saas.platform.common.infrastructure.mapper;

import java.util.List;

public interface TenantScopedMapper<T> {

    List<T> selectByTenantId(String tenantId);
}
