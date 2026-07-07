package com.supplychain.saas.module.srm.dto;

public record SupplierUserBindDTO(
    String supplierId,
    String userId,
    String username,
    String status,
    String remark
) {
}
