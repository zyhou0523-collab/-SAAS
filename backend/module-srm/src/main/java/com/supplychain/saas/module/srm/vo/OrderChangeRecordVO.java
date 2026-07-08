package com.supplychain.saas.module.srm.vo;

import java.time.LocalDateTime;

public record OrderChangeRecordVO(
    String changeRecordId,
    String tenantId,
    String purchaseOrderId,
    String poNo,
    String changeType,
    String beforeValue,
    String afterValue,
    String operator,
    LocalDateTime operateTime,
    String remark
) {
}
