package com.supplychain.saas.module.wms.repository;

import com.supplychain.saas.module.wms.dto.WmsInboundDraftRequest;
import com.supplychain.saas.module.wms.vo.WmsInboundDraftVO;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

@Repository
@Profile("preview")
public class WmsPreviewInboundDraftRepository implements WmsInboundDraftRepository {

    private final AtomicLong sequence = new AtomicLong(1000);
    private final Map<String, WmsInboundDraftVO> drafts = new ConcurrentHashMap<>();
    private final Map<String, String> sourceKeys = new ConcurrentHashMap<>();

    @Override
    public WmsInboundDraftVO createDraft(String tenantId, WmsInboundDraftRequest request) {
        String sourceKey = sourceKey(tenantId, request);
        if (!sourceKey.isBlank() && sourceKeys.containsKey(sourceKey)) {
            return drafts.get(sourceKeys.get(sourceKey));
        }
        String id = String.valueOf(sequence.incrementAndGet());
        String inboundNo = blank(request.inboundOrderNo()) ? "INB-DRAFT-" + id : request.inboundOrderNo();
        WmsInboundDraftVO draft = toDraft(id, tenantId, inboundNo, "DRAFT", request);
        drafts.put(key(tenantId, id), draft);
        drafts.put(key(tenantId, inboundNo), draft);
        if (!sourceKey.isBlank()) {
            sourceKeys.put(sourceKey, key(tenantId, id));
        }
        return draft;
    }

    @Override
    public WmsInboundDraftVO updateDraft(String tenantId, String id, WmsInboundDraftRequest request) {
        WmsInboundDraftVO existing = find(tenantId, id);
        if (!"DRAFT".equals(existing.inboundStatus())) {
            throw new IllegalStateException("only DRAFT inbound order can be edited: " + id);
        }
        WmsInboundDraftVO updated = toDraft(existing.id(), tenantId, existing.inboundOrderNo(), "DRAFT", request);
        drafts.put(key(tenantId, existing.id()), updated);
        drafts.put(key(tenantId, existing.inboundOrderNo()), updated);
        return updated;
    }

    @Override
    public WmsInboundDraftVO changeStatus(String tenantId, String id, String action, String targetStatus) {
        WmsInboundDraftVO existing = find(tenantId, id);
        if ("RELEASED".equals(targetStatus) && !"DRAFT".equals(existing.inboundStatus())) {
            throw new IllegalStateException("only DRAFT inbound order can be submitted: " + id);
        }
        if ("CANCELLED".equals(targetStatus) && !"DRAFT".equals(existing.inboundStatus())) {
            throw new IllegalStateException("only DRAFT inbound order can be cancelled: " + id);
        }
        if ("CLOSED".equals(targetStatus) && "CANCELLED".equals(existing.inboundStatus())) {
            throw new IllegalStateException("cancelled inbound order cannot be closed as a contract: " + id);
        }
        WmsInboundDraftVO changed = new WmsInboundDraftVO(
            existing.id(),
            existing.inboundOrderNo(),
            existing.tenantId(),
            targetStatus,
            existing.sourceModule(),
            existing.sourceBusinessId(),
            existing.sourceBusinessNo(),
            existing.supplierCode(),
            existing.warehouseCode(),
            existing.expectedArrivalDate(),
            existing.lines(),
            attributes(action)
        );
        drafts.put(key(tenantId, changed.id()), changed);
        drafts.put(key(tenantId, changed.inboundOrderNo()), changed);
        return changed;
    }

    @Override
    public String mode() {
        return "PREVIEW_MEMORY_INBOUND_DRAFTS";
    }

    private WmsInboundDraftVO find(String tenantId, String id) {
        WmsInboundDraftVO draft = drafts.get(key(tenantId, id));
        if (draft == null) {
            throw new IllegalStateException("inbound draft not found for tenant: " + id);
        }
        return draft;
    }

    private WmsInboundDraftVO toDraft(String id, String tenantId, String inboundNo, String status, WmsInboundDraftRequest request) {
        List<WmsInboundDraftVO.Line> lines = request.lines() == null ? List.of() : request.lines().stream()
            .map(line -> new WmsInboundDraftVO.Line(
                line.sourceLineId(),
                line.sourceLineId(),
                line.materialId(),
                line.materialCode(),
                line.materialName(),
                line.unitCode(),
                line.plannedQty(),
                blank(line.warehouseCode()) ? request.warehouseCode() : line.warehouseCode(),
                line.areaCode(),
                line.locationCode(),
                line.plantCode(),
                line.storageLocation(),
                blank(line.supplierCode()) ? request.supplierCode() : line.supplierCode(),
                status
            ))
            .toList();
        return new WmsInboundDraftVO(
            id,
            inboundNo,
            tenantId,
            status,
            blank(request.sourceModule()) ? "MANUAL" : request.sourceModule(),
            request.sourceBusinessId(),
            request.sourceBusinessNo(),
            request.supplierCode(),
            request.warehouseCode(),
            request.expectedArrivalDate(),
            lines,
            attributes("draft")
        );
    }

    private Map<String, String> attributes(String action) {
        return Map.of(
            "stage", "6.5",
            "action", action,
            "repositoryMode", mode(),
            "inventoryMutation", "disabled",
            "inventoryLedger", "disabled"
        );
    }

    private static String sourceKey(String tenantId, WmsInboundDraftRequest request) {
        if (blank(request.sourceModule()) || blank(request.sourceBusinessNo())) {
            return "";
        }
        return tenantId + ":" + request.sourceModule() + ":" + request.sourceBusinessNo();
    }

    private static String key(String tenantId, String id) {
        return tenantId + ":" + id;
    }

    private static boolean blank(String value) {
        return value == null || value.isBlank();
    }
}
