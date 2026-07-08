package com.supplychain.saas.module.srm.dto;

import com.supplychain.saas.module.srm.vo.PurchaseOrderLineVO;
import java.time.LocalDate;
import java.util.List;

public record PurchaseOrderSaveDTO(
    String poNo,
    String sourceType,
    String sourceInquiryId,
    String sourceQuotationId,
    String sourcePriceCompareId,
    String supplierId,
    LocalDate requiredDeliveryDate,
    String currency,
    String targetPlantId,
    String targetWarehouseId,
    String receiveAddress,
    List<PurchaseOrderLineVO> lines,
    String remark
) {
}
