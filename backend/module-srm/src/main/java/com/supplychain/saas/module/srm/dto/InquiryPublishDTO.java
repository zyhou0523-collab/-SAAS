package com.supplychain.saas.module.srm.dto;

import java.time.LocalDate;
import java.util.List;

public record InquiryPublishDTO(
    List<String> supplierIds,
    LocalDate quoteDeadline,
    String publishRemark
) {
}
