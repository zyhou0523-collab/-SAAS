package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.SupplierUserContext;

public interface SrmSupplierDataScopeService {

    SupplierUserContext currentSupplierContext(String tenantId, String userId, String username);
}
