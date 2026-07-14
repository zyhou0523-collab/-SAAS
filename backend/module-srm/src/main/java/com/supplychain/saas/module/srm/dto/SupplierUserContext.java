package com.supplychain.saas.module.srm.dto;

import java.util.List;

public record SupplierUserContext(
    String tenantId,
    String userId,
    String username,
    List<String> supplierIds,
    List<String> supplierNames,
    boolean supplierUser
) {
    public boolean hasSupplierBinding() {
        return supplierIds != null && !supplierIds.isEmpty();
    }
}
