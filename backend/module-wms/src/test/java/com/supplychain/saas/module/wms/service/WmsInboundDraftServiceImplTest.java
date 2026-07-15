package com.supplychain.saas.module.wms.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.supplychain.saas.module.wms.dto.WmsInboundDraftRequest;
import com.supplychain.saas.module.wms.integration.srm.SrmDeliveryNoticeToWmsInboundDraftDTO;
import com.supplychain.saas.module.wms.repository.WmsPreviewInboundDraftRepository;
import java.math.BigDecimal;
import java.util.List;
import org.junit.jupiter.api.Test;

class WmsInboundDraftServiceImplTest {

    private final WmsInboundDraftService service = new WmsInboundDraftServiceImpl(new WmsPreviewInboundDraftRepository());

    @Test
    void createUpdateSubmitAndCancelInboundDraftWithoutInventoryMutation() {
        var draft = service.createDraft("T10001", draftRequest("INB-S65-001", "MANUAL", "MANUAL-001"));

        assertThat(draft.inboundStatus()).isEqualTo("DRAFT");
        assertThat(draft.attributes()).containsEntry("inventoryMutation", "disabled");
        assertThat(service.updateDraft("T10001", draft.id(), draftRequest("INB-S65-001", "MANUAL", "MANUAL-001")).inboundStatus()).isEqualTo("DRAFT");
        assertThat(service.submit("T10001", draft.id()).inboundStatus()).isEqualTo("RELEASED");

        var anotherDraft = service.createDraft("T10001", draftRequest("INB-S65-002", "MANUAL", "MANUAL-002"));
        assertThat(service.cancel("T10001", anotherDraft.id()).inboundStatus()).isEqualTo("CANCELLED");
    }

    @Test
    void sourceIdempotencyReturnsExistingDraft() {
        var first = service.createDraft("T10001", draftRequest("INB-S65-SRM-001", "SRM", "DN-S65-001"));
        var second = service.createDraft("T10001", draftRequest("INB-S65-SRM-002", "SRM", "DN-S65-001"));

        assertThat(second.id()).isEqualTo(first.id());
        assertThat(second.inboundOrderNo()).isEqualTo(first.inboundOrderNo());
    }

    @Test
    void srmPreviewCreatesInboundDraft() {
        var draft = service.previewCreateFromSrm("T10001", new SrmDeliveryNoticeToWmsInboundDraftDTO(
            "T10001", "DN-S65-001", "DN-S65-001", "SUP-A-001", "SUP-ALPHA", "1", "WH-A-RAW", "2026-07-15",
            List.of(new SrmDeliveryNoticeToWmsInboundDraftDTO.Line("1", "MAT-A-1001", "RM-STEEL-01", "Steel Coil", "KG", new BigDecimal("10")))
        ));

        assertThat(draft.sourceModule()).isEqualTo("SRM");
        assertThat(draft.inboundStatus()).isEqualTo("DRAFT");
        assertThat(draft.attributes()).containsEntry("inventoryLedger", "disabled");
    }

    @Test
    void releasedDraftCannotBeEditedOrCancelled() {
        var draft = service.createDraft("T10001", draftRequest("INB-S65-003", "MANUAL", "MANUAL-003"));
        service.submit("T10001", draft.id());

        assertThatThrownBy(() -> service.updateDraft("T10001", draft.id(), draftRequest("INB-S65-003", "MANUAL", "MANUAL-003")))
            .isInstanceOf(IllegalStateException.class)
            .hasMessageContaining("only DRAFT");
        assertThatThrownBy(() -> service.cancel("T10001", draft.id()))
            .isInstanceOf(IllegalStateException.class)
            .hasMessageContaining("only DRAFT");
    }

    private static WmsInboundDraftRequest draftRequest(String inboundNo, String sourceModule, String sourceNo) {
        return new WmsInboundDraftRequest(
            "T10001",
            inboundNo,
            sourceModule,
            "SAAS",
            sourceNo,
            sourceNo,
            "SUP-A-001",
            "SUP-ALPHA",
            "1",
            "WH-A-RAW",
            "PURCHASE_RECEIVE",
            "2026-07-15",
            List.of(new WmsInboundDraftRequest.Line(
                "1",
                "MAT-A-1001",
                "RM-STEEL-01",
                "Steel Coil",
                "KG",
                new BigDecimal("10"),
                "WH-A-RAW",
                "RCV",
                "RCV-01",
                "PLANT-A",
                "SL-RAW",
                "SUP-ALPHA",
                "unit test"
            )),
            "unit test"
        );
    }
}
