package com.supplychain.saas.module.wms.integration.srm;

import static org.assertj.core.api.Assertions.assertThat;

import java.math.BigDecimal;
import java.util.List;
import org.junit.jupiter.api.Test;

class SrmWmsAdapterContractServiceTest {

    private final SrmWmsAdapterContractService service = new SrmWmsAdapterContractService();

    @Test
    void previewInboundDraftDoesNotMutateBusinessState() {
        var result = service.previewInboundDraft(new SrmDeliveryNoticeToWmsInboundDraftDTO(
            "T10001",
            "DN-A-001",
            "DN-A-001",
            "SUP-A-001",
            "SUP-ALPHA",
            "1",
            "WH-A-RAW",
            "2026-07-15",
            List.of(new SrmDeliveryNoticeToWmsInboundDraftDTO.Line(
                "1",
                "MAT-A-1001",
                "RM-STEEL-01",
                "Steel Coil",
                "KG",
                new BigDecimal("100")
            ))
        ));

        assertThat(result.sourceModule()).isEqualTo("SRM");
        assertThat(result.inboundStatus()).isEqualTo("DRAFT_ONLY");
        assertThat(result.materialCodes()).containsExactly("RM-STEEL-01");
        assertThat(result.attributes()).containsEntry("wmsMutation", "disabled");
    }

    @Test
    void previewReceiptResultIsContractOnly() {
        var result = service.previewReceiptResult(new WmsReceiptResultToSrmDTO(
            "T10001",
            "INB-A-001",
            "INB-A-001",
            "RCP-A-001",
            "DN-A-001",
            "DN-A-001",
            "POSTED",
            "2026-07-15",
            List.of(new WmsReceiptResultToSrmDTO.Line(
                "1",
                "RM-STEEL-01",
                new BigDecimal("100"),
                "KG",
                "BATCH-202607",
                "RCV-01"
            ))
        ));

        assertThat(result.sourceModule()).isEqualTo("WMS");
        assertThat(result.receiptStatus()).isEqualTo("POSTED");
        assertThat(result.attributes()).containsEntry("inventoryMutation", "disabled");
    }
}
