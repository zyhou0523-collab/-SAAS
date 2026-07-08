package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.domain.SrmSupplierAdmissionRecordEntity;
import com.supplychain.saas.module.srm.domain.SrmSupplierContactEntity;
import com.supplychain.saas.module.srm.domain.SrmSupplierUserEntity;
import com.supplychain.saas.module.srm.dto.SupplierQualificationDTO;
import com.supplychain.saas.module.srm.dto.SupplierQueryDTO;
import com.supplychain.saas.module.srm.dto.SupplierSaveDTO;
import com.supplychain.saas.module.srm.dto.SupplierUserBindDTO;
import com.supplychain.saas.module.srm.vo.SupplierVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;

public interface SrmSupplierService {

    List<SupplierVO> list(SupplierQueryDTO query);

    PageResult<SupplierVO> page(SupplierQueryDTO query, Integer pageNum, Integer pageSize);

    SupplierVO detail(SupplierQueryDTO query);

    SupplierVO create(String tenantId, String operator, SupplierSaveDTO request);

    SupplierVO update(String tenantId, String supplierId, String operator, SupplierSaveDTO request);

    SupplierVO submitAdmission(String tenantId, String supplierId, String operator);

    SupplierVO approve(String tenantId, String supplierId, String operator);

    SupplierVO reject(String tenantId, String supplierId, String operator, String reason);

    SupplierVO enable(String tenantId, String supplierId, String operator);

    SupplierVO disable(String tenantId, String supplierId, String operator);

    List<SupplierQualificationDTO> qualifications(String tenantId, String supplierId, String userId, boolean supplierScoped);

    SupplierQualificationDTO addQualification(String tenantId, String operator, String userId, boolean supplierScoped, SupplierQualificationDTO request);

    List<SrmSupplierContactEntity> contacts(String tenantId, String supplierId, String userId, boolean supplierScoped);

    List<SrmSupplierContactEntity> addContact(String tenantId, String supplierId, String operator, String userId, boolean supplierScoped, SrmSupplierContactEntity request);

    List<SrmSupplierUserEntity> users(String tenantId, String supplierId, String userId, boolean supplierScoped);

    List<SrmSupplierUserEntity> bindUser(String tenantId, String operator, SupplierUserBindDTO request);

    List<SrmSupplierAdmissionRecordEntity> admissionRecords(String tenantId, String supplierId, String userId, boolean supplierScoped);
}
