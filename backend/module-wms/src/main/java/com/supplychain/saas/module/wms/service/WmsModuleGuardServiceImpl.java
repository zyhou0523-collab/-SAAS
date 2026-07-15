package com.supplychain.saas.module.wms.service;

import org.springframework.stereotype.Service;

@Service
public class WmsModuleGuardServiceImpl implements WmsModuleGuardService {

    @Override
    public boolean canAccess(String tenantId, boolean platformSuperAdmin) {
        if (platformSuperAdmin) {
            return true;
        }
        if (tenantId == null || tenantId.isBlank()) {
            return false;
        }
        return !"T10002".equalsIgnoreCase(tenantId);
    }

    @Override
    public String forbiddenMessage(String tenantId) {
        return "Tenant " + (tenantId == null || tenantId.isBlank() ? "<missing>" : tenantId)
            + " is not authorized for WMS in the Stage 6.2 contract skeleton.";
    }
}
