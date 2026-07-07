package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record SrmInquirySupplierEntity(
    Long inquirySupplierId,
    String tenantId,
    Long inquiryId,
    String supplierId,
    String invitationStatus,
    String quoteStatus,
    LocalDateTime inviteTime,
    LocalDate quoteDeadline,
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
