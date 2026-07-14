package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.InquiryPublishDTO;
import com.supplychain.saas.module.srm.dto.InquiryQueryDTO;
import com.supplychain.saas.module.srm.dto.InquirySaveDTO;
import com.supplychain.saas.module.srm.mapper.SrmInquiryLineMapper;
import com.supplychain.saas.module.srm.mapper.SrmInquiryMapper;
import com.supplychain.saas.module.srm.mapper.SrmInquirySupplierMapper;
import com.supplychain.saas.module.srm.vo.InquiryVO;
import com.supplychain.saas.module.srm.vo.SupplierVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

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
    public PageResult<InquiryVO> page(InquiryQueryDTO query, Integer pageNum, Integer pageSize) {
        int normalizedPageSize = PageResult.normalizePageSize(pageSize);
        return PageResult.of(
            inquiryMapper.selectPage(query, PageResult.offset(pageNum, pageSize), normalizedPageSize),
            inquiryMapper.countList(query),
            pageNum,
            pageSize
        );
    }

    @Override
    public InquiryVO detail(InquiryQueryDTO query) {
        guardSupplierScope(query);
        InquiryVO detail = inquiryMapper.selectDetail(query);
        if (detail == null) {
            return null;
        }
        return new InquiryVO(
            detail.tenantId(),
            detail.inquiryId(),
            detail.inquiryNo(),
            detail.inquiryTitle(),
            detail.inquiryStatus(),
            detail.quoteDeadline(),
            detail.currency(),
            detail.targetPlantId(),
            detail.targetPlantCode(),
            detail.targetWarehouseId(),
            detail.targetWarehouseCode(),
            detail.lineCount(),
            detail.supplierCount(),
            detail.quotedSupplierCount(),
            detail.poGenerationStatus(),
            lineMapper.selectByInquiry(query.tenantId(), query.inquiryId()),
            supplierMapper.selectByInquiry(query.tenantId(), query.inquiryId(), query.userId(), query.supplierScoped())
        );
    }

    @Override
    @Transactional
    public InquiryVO create(String tenantId, String operator, InquirySaveDTO request) {
        inquiryMapper.insertInquiry(tenantId, operator, request);
        InquiryVO created = inquiryMapper.selectList(new InquiryQueryDTO(tenantId, null, operator, null, request.inquiryNo(), null, false))
            .stream()
            .findFirst()
            .orElse(null);
        if (created == null) {
            return null;
        }
        if (request.lines() != null && !request.lines().isEmpty()) {
            lineMapper.clearLines(tenantId, created.inquiryId(), operator);
            lineMapper.replaceLines(tenantId, created.inquiryId(), operator, request.lines());
        }
        if (request.supplierIds() != null && !request.supplierIds().isEmpty()) {
            supplierMapper.clearSuppliers(tenantId, created.inquiryId(), operator);
            supplierMapper.replaceSuppliers(tenantId, created.inquiryId(), operator, request.supplierIds());
        }
        return detail(new InquiryQueryDTO(tenantId, null, operator, created.inquiryId(), null, null, false));
    }

    @Override
    @Transactional
    public InquiryVO update(String tenantId, String inquiryId, String operator, InquirySaveDTO request) {
        inquiryMapper.updateInquiry(tenantId, inquiryId, operator, request);
        if (request.lines() != null) {
            lineMapper.clearLines(tenantId, inquiryId, operator);
        }
        if (request.lines() != null && !request.lines().isEmpty()) {
            lineMapper.replaceLines(tenantId, inquiryId, operator, request.lines());
        }
        if (request.supplierIds() != null) {
            supplierMapper.clearSuppliers(tenantId, inquiryId, operator);
        }
        if (request.supplierIds() != null && !request.supplierIds().isEmpty()) {
            supplierMapper.replaceSuppliers(tenantId, inquiryId, operator, request.supplierIds());
        }
        return inquiryMapper.selectDetail(new InquiryQueryDTO(tenantId, null, operator, inquiryId, null, null, false));
    }

    @Override
    @Transactional
    public InquiryVO publish(String tenantId, String inquiryId, String operator, InquiryPublishDTO request) {
        if (request != null && request.supplierIds() != null) {
            supplierMapper.clearSuppliers(tenantId, inquiryId, operator);
        }
        if (request != null && request.supplierIds() != null && !request.supplierIds().isEmpty()) {
            supplierMapper.replaceSuppliers(tenantId, inquiryId, operator, request.supplierIds());
        }
        supplierMapper.markPublished(tenantId, inquiryId, operator);
        inquiryMapper.updateStatus(tenantId, inquiryId, "QUOTING", operator);
        return inquiryMapper.selectDetail(new InquiryQueryDTO(tenantId, null, operator, inquiryId, null, null, false));
    }

    @Override
    @Transactional
    public InquiryVO close(String tenantId, String inquiryId, String operator) {
        inquiryMapper.updateStatus(tenantId, inquiryId, "CLOSED", operator);
        return inquiryMapper.selectDetail(new InquiryQueryDTO(tenantId, null, operator, inquiryId, null, null, false));
    }

    @Override
    @Transactional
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
