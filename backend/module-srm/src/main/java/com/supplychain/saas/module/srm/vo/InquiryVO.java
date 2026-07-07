package com.supplychain.saas.module.srm.vo;

import com.supplychain.saas.module.srm.dto.InquiryLineVO;
import java.time.LocalDate;
import java.util.List;

public record InquiryVO(
    String tenantId,
    String inquiryId,
    String inquiryNo,
    String inquiryTitle,
    String inquiryStatus,
    LocalDate quoteDeadline,
    String currency,
    String targetPlantId,
    String targetPlantCode,
    String targetWarehouseId,
    String targetWarehouseCode,
    Integer lineCount,
    Integer supplierCount,
    Integer quotedSupplierCount,
    String poGenerationStatus,
    List<InquiryLineVO> lines,
    List<SupplierVO> suppliers
) {
}
