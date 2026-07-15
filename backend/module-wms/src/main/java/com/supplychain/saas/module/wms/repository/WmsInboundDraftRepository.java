package com.supplychain.saas.module.wms.repository;

import com.supplychain.saas.module.wms.dto.WmsInboundDraftRequest;
import com.supplychain.saas.module.wms.vo.WmsInboundDraftVO;

public interface WmsInboundDraftRepository {

    WmsInboundDraftVO createDraft(String tenantId, WmsInboundDraftRequest request);

    WmsInboundDraftVO updateDraft(String tenantId, String id, WmsInboundDraftRequest request);

    WmsInboundDraftVO changeStatus(String tenantId, String id, String action, String targetStatus);

    String mode();
}
