package com.supplychain.saas.module.srm.dto;

import com.supplychain.saas.module.srm.vo.DeliveryNoticeLineVO;
import java.time.LocalDate;
import java.util.List;

public record DeliveryNoticeSaveDTO(
    String deliveryNoticeId,
    String deliveryNoticeNo,
    String supplierId,
    String purchaseOrderId,
    String factoryId,
    String receivingLocationId,
    LocalDate expectedArrivalDate,
    String contactName,
    String contactPhone,
    String vehicleNo,
    String logisticsNo,
    String attachmentFileId,
    String remark,
    List<DeliveryNoticeLineVO> lines
) {
}
