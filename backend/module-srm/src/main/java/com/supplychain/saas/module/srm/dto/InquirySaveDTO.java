package com.supplychain.saas.module.srm.dto;

import java.time.LocalDate;
import java.util.List;

public record InquirySaveDTO(
    String inquiryNo,
    String inquiryTitle,
    LocalDate quoteDeadline,
    String currency,
    String targetPlantId,
    String targetWarehouseId,
    List<InquiryLineVO> lines,
    List<String> supplierIds,
    String remark
) {
}
