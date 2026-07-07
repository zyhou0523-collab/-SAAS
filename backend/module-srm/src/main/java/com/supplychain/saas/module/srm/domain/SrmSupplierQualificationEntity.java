package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record SrmSupplierQualificationEntity(
    Long qualificationId,
    String tenantId,
    String supplierId,
    String qualificationName,
    String qualificationStatus,
    String fileId,
    String fileName,
    LocalDate expireDate,
    String reviewer,
    LocalDateTime reviewTime,
    String createBy,
    LocalDateTime createTime,
    String updateBy,
    LocalDateTime updateTime,
    String delFlag,
    String remark
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
