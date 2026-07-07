package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.InquiryPublishDTO;
import com.supplychain.saas.module.srm.dto.InquiryQueryDTO;
import com.supplychain.saas.module.srm.dto.InquirySaveDTO;
import com.supplychain.saas.module.srm.mapper.SrmInquiryLineMapper;
import com.supplychain.saas.module.srm.mapper.SrmInquiryMapper;
import com.supplychain.saas.module.srm.mapper.SrmInquirySupplierMapper;
import com.supplychain.saas.module.srm.vo.InquiryVO;
import com.supplychain.saas.module.srm.vo.SupplierVO;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class SrmInquiryServiceImpl implements SrmInquiryService {

    private final SrmInquiryMapper inquiryMapper;
    private final SrmInquiryLineMapper lineMapper;
    private final SrmInquirySupplierMapper supplierMapper;

    public SrmInquiryServiceImpl(SrmInquiryMapper inquiryMapper, SrmInquiryLineMapper lineMapper, SrmInquirySupplierMapper supplierMapper) {
        this.inquiryMapper = inquiryMapper;
        this.lineMapper = lineMapper;
        this.supplierMapper = supplierMapper;
    }

    @Override
    public List<InquiryVO> list(InquiryQueryDTO query) {
        return inquiryMapper.selectList(query);
    }

    @Override
    public InquiryVO detail(InquiryQueryDTO query) {
        guardSupplierScope(query);
        return inquiryMapper.selectDetail(query);
    }

    @Override
    public InquiryVO create(String tenantId, String operator, InquirySaveDTO request) {
        inquiryMapper.insertInquiry(tenantId, operator, request);
        return inquiryMapper.selectList(new InquiryQueryDTO(tenantId, null, operator, null, request.inquiryNo(), null, false))
            .stream()
            .findFirst()
            .orElse(null);
    }

    @Override
    public InquiryVO update(String tenantId, String inquiryId, String operator, InquirySaveDTO request) {
        inquiryMapper.updateInquiry(tenantId, inquiryId, operator, request);
        if (request.lines() != null) {
            lineMapper.replaceLines(tenantId, inquiryId, operator, request.lines());
        }
        if (request.supplierIds() != null) {
            supplierMapper.replaceSuppliers(tenantId, inquiryId, operator, request.supplierIds());
        }
        return inquiryMapper.selectDetail(new InquiryQueryDTO(tenantId, null, operator, inquiryId, null, null, false));
    }

    @Override
    public InquiryVO publish(String tenantId, String inquiryId, String operator, InquiryPublishDTO request) {
        if (request != null && request.supplierIds() != null) {
            supplierMapper.replaceSuppliers(tenantId, inquiryId, operator, request.supplierIds());
        }
        supplierMapper.markPublished(tenantId, inquiryId, operator);
        inquiryMapper.updateStatus(tenantId, inquiryId, "QUOTING", operator);
        return inquiryMapper.selectDetail(new InquiryQueryDTO(tenantId, null, operator, inquiryId, null, null, false));
    }

    @Override
    public InquiryVO close(String tenantId, String inquiryId, String operator) {
        inquiryMapper.updateStatus(tenantId, inquiryId, "CLOSED", operator);
        return inquiryMapper.selectDetail(new InquiryQueryDTO(tenantId, null, operator, inquiryId, null, null, false));
    }

    @Override
    public InquiryVO cancel(String tenantId, String inquiryId, String operator) {
        inquiryMapper.updateStatus(tenantId, inquiryId, "CANCELLED", operator);
        return inquiryMapper.selectDetail(new InquiryQueryDTO(tenantId, null, operator, inquiryId, null, null, false));
    }

    @Override
    public List<SupplierVO> suppliers(InquiryQueryDTO query) {
        guardSupplierScope(query);
        return supplierMapper.selectByInquiry(query.tenantId(), query.inquiryId(), query.userId(), query.supplierScoped());
    }

    private void guardSupplierScope(InquiryQueryDTO query) {
        if (!Boolean.TRUE.equals(query.supplierScoped())) {
            return;
        }
        if (query.userId() == null || supplierMapper.countSupplierAccess(query.tenantId(), query.inquiryId(), query.userId()) <= 0) {
            throw new IllegalArgumentException("Supplier inquiry scope denied");
        }
    }
}
