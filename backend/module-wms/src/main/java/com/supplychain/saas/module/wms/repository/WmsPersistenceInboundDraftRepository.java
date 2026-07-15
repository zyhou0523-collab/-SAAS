package com.supplychain.saas.module.wms.repository;

import com.supplychain.saas.module.wms.dto.WmsInboundDraftRequest;
import com.supplychain.saas.module.wms.mapper.WmsInboundDraftCommandMapper;
import com.supplychain.saas.module.wms.vo.WmsInboundDraftVO;
import java.util.List;
import java.util.Map;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

@Repository
@Profile({"dev", "test", "prod"})
public class WmsPersistenceInboundDraftRepository implements WmsInboundDraftRepository {

    private final WmsInboundDraftCommandMapper mapper;

    public WmsPersistenceInboundDraftRepository(WmsInboundDraftCommandMapper mapper) {
        this.mapper = mapper;
    }

    @Override
    public WmsInboundDraftVO createDraft(String tenantId, WmsInboundDraftRequest request) {
        Long existingId = existingSourceId(tenantId, request);
        if (existingId != null) {
            return accepted(String.valueOf(existingId), mapper.findNoById(tenantId, existingId), tenantId, "DRAFT", request, "idempotent-source-hit");
        }
        mapper.insertHeader(tenantId, request);
        Long id = mapper.findIdByNo(tenantId, request.inboundOrderNo());
        insertLines(tenantId, id, "DRAFT", request);
        return accepted(String.valueOf(id), request.inboundOrderNo(), tenantId, "DRAFT", request, "create");
    }

    @Override
    public WmsInboundDraftVO updateDraft(String tenantId, String id, WmsInboundDraftRequest request) {
        ensureAffected(mapper.updateHeader(tenantId, id, request), "inbound draft not found or not editable: " + id);
        Long inboundOrderId = mapper.findId(tenantId, id);
        mapper.deleteLines(tenantId, inboundOrderId);
        insertLines(tenantId, inboundOrderId, "DRAFT", request);
        return accepted(String.valueOf(inboundOrderId), request.inboundOrderNo(), tenantId, "DRAFT", request, "update");
    }

    @Override
    public WmsInboundDraftVO changeStatus(String tenantId, String id, String action, String targetStatus) {
        ensureAffected(mapper.updateStatus(tenantId, id, targetStatus), "inbound draft not found for tenant: " + id);
        return new WmsInboundDraftVO(id, id, tenantId, targetStatus, null, null, null, null, null, null, List.of(), attributes(action));
    }

    @Override
    public String mode() {
        return "MYSQL_PERSISTENCE_INBOUND_DRAFTS";
    }

    private Long existingSourceId(String tenantId, WmsInboundDraftRequest request) {
        if (request.sourceModule() == null || request.sourceModule().isBlank() || request.sourceBusinessNo() == null || request.sourceBusinessNo().isBlank()) {
            return null;
        }
        return mapper.findActiveBySource(tenantId, request.sourceModule(), request.sourceBusinessNo());
    }

    private void insertLines(String tenantId, Long inboundOrderId, String lineStatus, WmsInboundDraftRequest request) {
        int lineNo = 1;
        for (WmsInboundDraftRequest.Line line : request.lines()) {
            mapper.insertLine(tenantId, inboundOrderId, lineNo++, lineStatus, line);
        }
    }

    private WmsInboundDraftVO accepted(String id, String inboundNo, String tenantId, String status, WmsInboundDraftRequest request, String action) {
        List<WmsInboundDraftVO.Line> lines = request.lines() == null ? List.of() : request.lines().stream()
            .map(line -> new WmsInboundDraftVO.Line(
                line.sourceLineId(),
                line.sourceLineId(),
                line.materialId(),
                line.materialCode(),
                line.materialName(),
                line.unitCode(),
                line.plannedQty(),
                line.warehouseCode(),
                line.areaCode(),
                line.locationCode(),
                line.plantCode(),
                line.storageLocation(),
                line.supplierCode(),
                status
            ))
            .toList();
        return new WmsInboundDraftVO(
            id,
            inboundNo,
            tenantId,
            status,
            request.sourceModule(),
            request.sourceBusinessId(),
            request.sourceBusinessNo(),
            request.supplierCode(),
            request.warehouseCode(),
            request.expectedArrivalDate(),
            lines,
            attributes(action)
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

    private static void ensureAffected(int rows, String message) {
        if (rows < 1) {
            throw new IllegalStateException(message);
        }
    }
}
