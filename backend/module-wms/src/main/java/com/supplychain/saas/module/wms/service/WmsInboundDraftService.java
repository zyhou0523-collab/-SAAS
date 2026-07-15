package com.supplychain.saas.module.wms.service;

import com.supplychain.saas.module.wms.dto.WmsInboundDraftRequest;
import com.supplychain.saas.module.wms.integration.srm.SrmDeliveryNoticeToWmsInboundDraftDTO;
import com.supplychain.saas.module.wms.vo.WmsInboundDraftVO;

public interface WmsInboundDraftService {

    WmsInboundDraftVO createDraft(String tenantId, WmsInboundDraftRequest request);

    WmsInboundDraftVO updateDraft(String tenantId, String id, WmsInboundDraftRequest request);

    WmsInboundDraftVO submit(String tenantId, String id);

    WmsInboundDraftVO cancel(String tenantId, String id);

    WmsInboundDraftVO closeContract(String tenantId, String id);

    WmsInboundDraftVO previewCreateFromSrm(String tenantId, SrmDeliveryNoticeToWmsInboundDraftDTO request);
}
