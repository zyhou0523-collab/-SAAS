package com.supplychain.saas.module.srm.dto;

public record DeliveryNoticeSubmitDTO(
    String submitRemark,
    Boolean emitEventImmediately
) {
}
