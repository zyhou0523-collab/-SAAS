package com.supplychain.saas.module.srm.dto;

import java.util.List;

public record QuotationSaveDTO(
    String inquiryId,
    String supplierId,
    String currency,
    List<QuotationLineVO> lines,
    String remark
) {
}
