package com.supplychain.saas.module.srm.dto;

import com.supplychain.saas.module.srm.vo.PurchaseOrderLineVO;
import java.time.LocalDate;
import java.util.List;

public record OrderConfirmDTO(
    String confirmStatus,
    LocalDate expectedDeliveryDate,
    List<PurchaseOrderLineVO> lines,
    String confirmRemark
) {
}
