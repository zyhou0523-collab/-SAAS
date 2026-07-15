package com.supplychain.saas.module.wms.vo;

import java.math.BigDecimal;
import java.util.Map;

public record WmsReadModelRowVO(
    String resource,
    String id,
    String code,
    String name,
    String tenantId,
    String status,
    String warehouseCode,
    String warehouseName,
    String areaCode,
    String areaName,
    String locationCode,
    String locationName,
    String materialCode,
    String materialName,
    String unitCode,
    BigDecimal totalQty,
    BigDecimal availableQty,
    BigDecimal allocatedQty,
    BigDecimal frozenQty,
    String batchNo,
    String snCode,
    String sourceModule,
    String sourceBusinessNo,
    String supplierCode,
    String supplierName,
    String customerCode,
    String customerName,
    String businessDate,
    Map<String, String> mdmRefs,
    String remark
) {
}
