package com.supplychain.saas.module.srm.vo;

import java.time.LocalDate;

public record SupplierPortalQualificationVO(
    String qualificationId,
    String tenantId,
    String supplierId,
    String qualificationName,
    String qualificationStatus,
    String fileId,
    String fileName,
    LocalDate expireDate,
    String reviewer,
    String remark
) {
}
