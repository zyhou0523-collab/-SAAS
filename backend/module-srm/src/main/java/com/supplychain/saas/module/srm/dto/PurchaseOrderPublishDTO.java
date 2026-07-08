package com.supplychain.saas.module.srm.dto;

import java.util.List;

public record PurchaseOrderPublishDTO(
    List<String> notifySupplierIds,
    String publishRemark
) {
}
