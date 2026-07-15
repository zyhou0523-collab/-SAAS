package com.supplychain.saas.module.wms.integration.srm;

import java.math.BigDecimal;
import java.util.List;

public record WmsReceiptResultToSrmDTO(
    String tenantId,
    String inboundOrderId,
    String inboundOrderNo,
    String receiptNo,
    String sourceBusinessId,
    String sourceBusinessNo,
    String receiptStatus,
    String receiptDate,
    List<Line> lines
) {

    public record Line(
        String sourceLineId,
        String materialCode,
        BigDecimal receivedQty,
        String unitCode,
        String batchNo,
        String locationCode
    ) {
    }
}
