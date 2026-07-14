package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.SupplierUserContext;
import com.supplychain.saas.module.srm.mapper.SrmSupplierPortalMapper;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class SrmSupplierDataScopeServiceImpl implements SrmSupplierDataScopeService {

    private final SrmSupplierPortalMapper supplierPortalMapper;

    public SrmSupplierDataScopeServiceImpl(SrmSupplierPortalMapper supplierPortalMapper) {
        this.supplierPortalMapper = supplierPortalMapper;
    }

    @Override
    public SupplierUserContext currentSupplierContext(String tenantId, String userId, String username) {
        if (isBlank(tenantId) || (isBlank(userId) && isBlank(username))) {
            return new SupplierUserContext(tenantId, userId, username, List.of(), List.of(), true);
        }
        return new SupplierUserContext(
            tenantId,
            userId,
            username,
            supplierPortalMapper.selectSupplierIds(tenantId, userId, username),
            supplierPortalMapper.selectSupplierNames(tenantId, userId, username),
            true
        );
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
