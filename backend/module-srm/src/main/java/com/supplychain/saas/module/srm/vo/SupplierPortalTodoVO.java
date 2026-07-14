package com.supplychain.saas.module.srm.vo;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record SupplierPortalTodoVO(
    String todoId,
    String tenantId,
    String supplierId,
    String todoType,
    String todoTitle,
    String businessId,
    String businessNo,
    String status,
    String severity,
    LocalDate dueDate,
    LocalDateTime createTime
) {
}
