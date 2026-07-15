package com.supplychain.saas.module.wms.service;

public interface WmsModuleGuardService {

    boolean canAccess(String tenantId, boolean platformSuperAdmin);

    String forbiddenMessage(String tenantId);
}
