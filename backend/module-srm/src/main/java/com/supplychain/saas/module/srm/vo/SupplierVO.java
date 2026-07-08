package com.supplychain.saas.module.srm.vo;

import com.supplychain.saas.module.srm.domain.SrmSupplierAdmissionRecordEntity;
import com.supplychain.saas.module.srm.domain.SrmSupplierContactEntity;
import com.supplychain.saas.module.srm.domain.SrmSupplierUserEntity;
import com.supplychain.saas.module.srm.dto.SupplierQualificationDTO;
import java.util.List;
import org.apache.ibatis.annotations.AutomapConstructor;

public record SupplierVO(
    String tenantId,
    String supplierId,
    String supplierCode,
    String supplierName,
    String supplierType,
    String admissionStatus,
    String cooperationStatus,
    String supplierCategory,
    String purchaseCategory,
    String qualificationStatus,
    String paymentTerm,
    String paymentMethod,
    String cooperationScope,
    String riskLevel,
    String status,
    String remark,
    List<SrmSupplierContactEntity> contacts,
    List<SupplierQualificationDTO> qualifications,
    List<SrmSupplierUserEntity> users,
    List<SrmSupplierAdmissionRecordEntity> admissionRecords
) {
    @AutomapConstructor
    public SupplierVO(
        String tenantId,
        String supplierId,
        String supplierCode,
        String supplierName,
        String supplierType,
        String admissionStatus,
        String cooperationStatus,
        String supplierCategory,
        String purchaseCategory,
        String qualificationStatus,
        String paymentTerm,
        String paymentMethod,
        String cooperationScope,
        String riskLevel,
        String status,
        String remark
    ) {
        this(
            tenantId,
            supplierId,
            supplierCode,
            supplierName,
            supplierType,
            admissionStatus,
            cooperationStatus,
            supplierCategory,
            purchaseCategory,
            qualificationStatus,
            paymentTerm,
            paymentMethod,
            cooperationScope,
            riskLevel,
            status,
            remark,
            List.of(),
            List.of(),
            List.of(),
            List.of()
        );
    }
}
