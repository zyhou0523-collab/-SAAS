package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.domain.SrmSupplierAdmissionRecordEntity;
import com.supplychain.saas.module.srm.domain.SrmSupplierContactEntity;
import com.supplychain.saas.module.srm.domain.SrmSupplierUserEntity;
import com.supplychain.saas.module.srm.dto.SupplierQualificationDTO;
import com.supplychain.saas.module.srm.dto.SupplierQueryDTO;
import com.supplychain.saas.module.srm.dto.SupplierSaveDTO;
import com.supplychain.saas.module.srm.dto.SupplierUserBindDTO;
import com.supplychain.saas.module.srm.mapper.SrmSupplierMapper;
import com.supplychain.saas.module.srm.vo.SupplierVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class SrmSupplierServiceImpl implements SrmSupplierService {

    private final SrmSupplierMapper supplierMapper;

    public SrmSupplierServiceImpl(SrmSupplierMapper supplierMapper) {
        this.supplierMapper = supplierMapper;
    }

    @Override
    public List<SupplierVO> list(SupplierQueryDTO query) {
        return supplierMapper.selectList(query);
    }

    @Override
    public PageResult<SupplierVO> page(SupplierQueryDTO query, Integer pageNum, Integer pageSize) {
        int normalizedPageSize = PageResult.normalizePageSize(pageSize);
        return PageResult.of(
            supplierMapper.selectPage(query, PageResult.offset(pageNum, pageSize), normalizedPageSize),
            supplierMapper.countList(query),
            pageNum,
            pageSize
        );
    }

    @Override
    public SupplierVO detail(SupplierQueryDTO query) {
        SupplierVO detail = supplierMapper.selectDetail(query);
        if (detail == null) {
            return null;
        }
        return new SupplierVO(
            detail.tenantId(),
            detail.supplierId(),
            detail.supplierCode(),
            detail.supplierName(),
            detail.supplierType(),
            detail.admissionStatus(),
            detail.cooperationStatus(),
            detail.supplierCategory(),
            detail.purchaseCategory(),
            detail.qualificationStatus(),
            detail.paymentTerm(),
            detail.paymentMethod(),
            detail.cooperationScope(),
            detail.riskLevel(),
            detail.status(),
            detail.remark(),
            supplierMapper.selectContacts(query.tenantId(), query.supplierId()),
            supplierMapper.selectQualifications(query.tenantId(), query.supplierId()),
            supplierMapper.selectUsers(query.tenantId(), query.supplierId()),
            supplierMapper.selectAdmissionRecords(query.tenantId(), query.supplierId())
        );
    }

    @Override
    public SupplierVO create(String tenantId, String operator, SupplierSaveDTO request) {
        supplierMapper.insertProfile(tenantId, operator, request);
        return detail(new SupplierQueryDTO(tenantId, null, operator, request.supplierId(), null, null, null, null));
    }

    @Override
    public SupplierVO update(String tenantId, String supplierId, String operator, SupplierSaveDTO request) {
        supplierMapper.updateProfile(tenantId, supplierId, operator, request);
        return detail(new SupplierQueryDTO(tenantId, null, operator, supplierId, null, null, null, null));
    }

    @Override
    public SupplierVO submitAdmission(String tenantId, String supplierId, String operator) {
        return changeAdmission(tenantId, supplierId, operator, "PENDING_REVIEW", "POTENTIAL", "ENABLED", "SUBMIT", "提交准入申请");
    }

    @Override
    public SupplierVO approve(String tenantId, String supplierId, String operator) {
        return changeAdmission(tenantId, supplierId, operator, "ADMITTED", "ACTIVE", "ENABLED", "APPROVE", "审核通过");
    }

    @Override
    public SupplierVO reject(String tenantId, String supplierId, String operator, String reason) {
        return changeAdmission(tenantId, supplierId, operator, "REJECTED", "POTENTIAL", "ENABLED", "REJECT", reason);
    }

    @Override
    public SupplierVO enable(String tenantId, String supplierId, String operator) {
        supplierMapper.updateAdmissionStatus(tenantId, supplierId, "ADMITTED", "ACTIVE", "ENABLED", operator);
        return detail(new SupplierQueryDTO(tenantId, null, operator, supplierId, null, null, null, null));
    }

    @Override
    public SupplierVO disable(String tenantId, String supplierId, String operator) {
        return changeAdmission(tenantId, supplierId, operator, "SUSPENDED", "SUSPENDED", "DISABLED", "SUSPEND", "暂停合作");
    }

    @Override
    public List<SupplierQualificationDTO> qualifications(String tenantId, String supplierId, String userId, boolean supplierScoped) {
        guardSupplierScope(tenantId, supplierId, userId, supplierScoped);
        return supplierMapper.selectQualifications(tenantId, supplierId);
    }

    @Override
    public SupplierQualificationDTO addQualification(String tenantId, String operator, String userId, boolean supplierScoped, SupplierQualificationDTO request) {
        guardSupplierScope(tenantId, request.supplierId(), userId, supplierScoped);
        supplierMapper.insertQualification(tenantId, operator, request);
        return request;
    }

    @Override
    public List<SrmSupplierContactEntity> contacts(String tenantId, String supplierId, String userId, boolean supplierScoped) {
        guardSupplierScope(tenantId, supplierId, userId, supplierScoped);
        return supplierMapper.selectContacts(tenantId, supplierId);
    }

    @Override
    public List<SrmSupplierContactEntity> addContact(String tenantId, String supplierId, String operator, String userId, boolean supplierScoped, SrmSupplierContactEntity request) {
        guardSupplierScope(tenantId, supplierId, userId, supplierScoped);
        SrmSupplierContactEntity normalized = new SrmSupplierContactEntity(
            request.contactId(),
            tenantId,
            supplierId,
            request.contactName(),
            request.position(),
            request.contactPhone(),
            request.contactEmail(),
            request.primaryFlag(),
            request.status(),
            operator,
            request.createTime(),
            operator,
            request.updateTime(),
            request.delFlag(),
            request.remark()
        );
        supplierMapper.insertContact(tenantId, operator, normalized);
        return contacts(tenantId, supplierId, userId, supplierScoped);
    }

    @Override
    public List<SrmSupplierUserEntity> users(String tenantId, String supplierId, String userId, boolean supplierScoped) {
        guardSupplierScope(tenantId, supplierId, userId, supplierScoped);
        return supplierMapper.selectUsers(tenantId, supplierId);
    }

    @Override
    public List<SrmSupplierUserEntity> bindUser(String tenantId, String operator, SupplierUserBindDTO request) {
        supplierMapper.insertSupplierUser(tenantId, operator, request);
        return users(tenantId, request.supplierId(), null, false);
    }

    @Override
    public List<SrmSupplierAdmissionRecordEntity> admissionRecords(String tenantId, String supplierId, String userId, boolean supplierScoped) {
        guardSupplierScope(tenantId, supplierId, userId, supplierScoped);
        return supplierMapper.selectAdmissionRecords(tenantId, supplierId);
    }

    private SupplierVO changeAdmission(
        String tenantId,
        String supplierId,
        String operator,
        String toStatus,
        String cooperationStatus,
        String status,
        String actionType,
        String remark
    ) {
        SupplierVO current = detail(new SupplierQueryDTO(tenantId, null, operator, supplierId, null, null, null, null));
        String fromStatus = current == null ? null : current.admissionStatus();
        supplierMapper.updateAdmissionStatus(tenantId, supplierId, toStatus, cooperationStatus, status, operator);
        supplierMapper.insertAdmissionRecord(tenantId, supplierId, fromStatus, toStatus, actionType, operator, remark);
        return detail(new SupplierQueryDTO(tenantId, null, operator, supplierId, null, null, null, null));
    }

    private void guardSupplierScope(String tenantId, String supplierId, String userId, boolean supplierScoped) {
        if (!supplierScoped) {
            return;
        }
        if (userId == null || userId.isBlank() || supplierMapper.countSupplierUserBinding(tenantId, supplierId, userId) <= 0) {
            throw new IllegalArgumentException("Supplier data scope denied");
        }
    }
}
