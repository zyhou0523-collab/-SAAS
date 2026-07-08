package com.supplychain.saas.module.srm.dto;

import java.util.List;

public record ReconciliationSaveDTO(
    String reconciliationId,
    String reconciliationNo,
    String supplierId,
    List<String> fulfillmentResultIds,
    String remark
) {
}
