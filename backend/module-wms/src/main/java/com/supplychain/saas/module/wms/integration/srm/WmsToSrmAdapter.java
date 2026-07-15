package com.supplychain.saas.module.wms.integration.srm;

public interface WmsToSrmAdapter {

    WmsReceiptReferenceVO previewReceiptResult(WmsReceiptResultToSrmDTO request);
}
