package com.supplychain.saas.module.srm.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record InquiryLineVO(
    String inquiryLineId,
    Integer lineNo,
    String materialId,
    String materialCode,
    String materialName,
    String unitId,
    String unitCode,
    BigDecimal inquiryQty,
    LocalDate demandDate,
    String targetPlantId,
    String targetWarehouseId,
    BigDecimal targetPrice,
    String remark
) {
}
