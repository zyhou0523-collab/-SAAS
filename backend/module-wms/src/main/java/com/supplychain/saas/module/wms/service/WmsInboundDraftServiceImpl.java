package com.supplychain.saas.module.wms.service;

import com.supplychain.saas.module.wms.dto.WmsInboundDraftRequest;
import com.supplychain.saas.module.wms.integration.srm.SrmDeliveryNoticeToWmsInboundDraftDTO;
import com.supplychain.saas.module.wms.repository.WmsInboundDraftRepository;
import com.supplychain.saas.module.wms.vo.WmsInboundDraftVO;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class WmsInboundDraftServiceImpl implements WmsInboundDraftService {

    private final WmsInboundDraftRepository repository;

    public WmsInboundDraftServiceImpl(WmsInboundDraftRepository repository) {
        this.repository = repository;
    }

    @Override
    public WmsInboundDraftVO createDraft(String tenantId, WmsInboundDraftRequest request) {
        validateDraft(tenantId, request);
        return repository.createDraft(tenantId, request);
    }

    @Override
    public WmsInboundDraftVO updateDraft(String tenantId, String id, WmsInboundDraftRequest request) {
        WmsBaseDataCommandServiceImpl.require(id, "inbound draft id");
        validateDraft(tenantId, request);
        return repository.updateDraft(tenantId, id, request);
    }

    @Override
    public WmsInboundDraftVO submit(String tenantId, String id) {
        WmsBaseDataCommandServiceImpl.require(id, "inbound draft id");
        return repository.changeStatus(tenantId, id, "submit", "RELEASED");
    }

    @Override
    public WmsInboundDraftVO cancel(String tenantId, String id) {
        WmsBaseDataCommandServiceImpl.require(id, "inbound draft id");
        return repository.changeStatus(tenantId, id, "cancel", "CANCELLED");
    }

    @Override
    public WmsInboundDraftVO closeContract(String tenantId, String id) {
        WmsBaseDataCommandServiceImpl.require(id, "inbound draft id");
        return repository.changeStatus(tenantId, id, "close-contract", "CLOSED");
    }

    @Override
    public WmsInboundDraftVO previewCreateFromSrm(String tenantId, SrmDeliveryNoticeToWmsInboundDraftDTO request) {
        WmsBaseDataCommandServiceImpl.requireTenant(tenantId, request.tenantId());
        WmsInboundDraftRequest draftRequest = new WmsInboundDraftRequest(
            tenantId,
            "DRAFT-" + safeNo(request.deliveryNoticeNo()),
            "SRM",
            "SAAS-SRM",
            request.deliveryNoticeId(),
            request.deliveryNoticeNo(),
            request.supplierId(),
            request.supplierCode(),
            request.warehouseId(),
            request.warehouseCode(),
            "PURCHASE_RECEIVE",
            request.expectedArrivalDate(),
            request.lines() == null ? List.of() : request.lines().stream()
                .map(line -> new WmsInboundDraftRequest.Line(
                    line.sourceLineId(),
                    line.materialId(),
                    line.materialCode(),
                    line.materialName(),
                    line.unitCode(),
                    line.plannedQty(),
                    request.warehouseCode(),
                    null,
                    null,
                    null,
                    null,
                    request.supplierCode(),
                    "SRM delivery notice preview line"
                ))
                .toList(),
            "Created by Stage 6.5 SRM adapter preview. No SRM mutation and no inventory mutation."
        );
        return createDraft(tenantId, draftRequest);
    }

    private static void validateDraft(String tenantId, WmsInboundDraftRequest request) {
        WmsBaseDataCommandServiceImpl.requireTenant(tenantId, request.tenantId());
        WmsBaseDataCommandServiceImpl.require(request.warehouseCode(), "warehouseCode");
        WmsBaseDataCommandServiceImpl.require(request.supplierCode(), "supplierCode");
        if (request.lines() == null || request.lines().isEmpty()) {
            throw new IllegalArgumentException("inbound draft lines are required");
        }
        request.lines().forEach(line -> {
            WmsBaseDataCommandServiceImpl.require(line.materialCode(), "line.materialCode");
            if (line.plannedQty() == null || line.plannedQty().signum() <= 0) {
                throw new IllegalArgumentException("line.plannedQty must be greater than zero");
            }
        });
    }

    private static String safeNo(String value) {
        return value == null || value.isBlank() ? "SRM-DN" : value;
    }
}
