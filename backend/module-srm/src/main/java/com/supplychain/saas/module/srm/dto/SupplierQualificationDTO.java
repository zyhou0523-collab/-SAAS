package com.supplychain.saas.module.srm.dto;

import java.time.LocalDate;

public record SupplierQualificationDTO(
    Long qualificationId,
    String supplierId,
    String qualificationName,
    String qualificationStatus,
    String fileId,
    String fileName,
    LocalDate expireDate,
    String remark
) {
}
