package com.supplychain.saas.module.wms.integration.srm;

public interface SrmToWmsAdapter {

    WmsInboundReferenceVO previewInboundDraft(SrmDeliveryNoticeToWmsInboundDraftDTO request);
}
