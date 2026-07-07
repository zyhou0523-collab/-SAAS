package com.supplychain.saas.platform.auth.application.service;

import com.supplychain.saas.platform.auth.domain.entity.PlatformUserEntity;
import java.util.List;

public interface PlatformUserQueryService {

    PlatformUserEntity findByUsername(String username);

    List<PlatformUserEntity> listUsers(String tenantId);
}
