package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.QuotationQueryDTO;
import com.supplychain.saas.module.srm.dto.QuotationSaveDTO;
import com.supplychain.saas.module.srm.dto.QuotationSubmitDTO;
import com.supplychain.saas.module.srm.mapper.SrmQuotationLineMapper;
import com.supplychain.saas.module.srm.mapper.SrmQuotationMapper;
import com.supplychain.saas.module.srm.vo.QuotationVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SrmQuotationServiceImpl implements SrmQuotationService {

    private final SrmQuotationMapper quotationMapper;
    private final SrmQuotationLineMapper lineMapper;

    public SrmQuotationServiceImpl(SrmQuotationMapper quotationMapper, SrmQuotationLineMapper lineMapper) {
        this.quotationMapper = quotationMapper;
        this.lineMapper = lineMapper;
    }

    @Override
    public List<QuotationVO> list(QuotationQueryDTO query) {
        return quotationMapper.selectList(query);
    }

    @Override
    public PageResult<QuotationVO> page(QuotationQueryDTO query, Integer pageNum, Integer pageSize) {
        int normalizedPageSize = PageResult.normalizePageSize(pageSize);
        return PageResult.of(
            quotationMapper.selectPage(query, PageResult.offset(pageNum, pageSize), normalizedPageSize),
            quotationMapper.countList(query),
            pageNum,
            pageSize
        );
    }

    @Override
    public QuotationVO detail(QuotationQueryDTO query) {
        guardSupplierScope(query);
        QuotationVO detail = quotationMapper.selectDetail(query);
        if (detail == null) {
            return null;
        }
        return new QuotationVO(
            detail.tenantId(),
            detail.quotationId(),
            detail.quotationNo(),
            detail.inquiryId(),
            detail.inquiryNo(),
            detail.supplierId(),
            detail.supplierCode(),
            detail.supplierName(),
            detail.quotationStatus(),
            detail.currency(),
            detail.totalUntaxedAmount(),
            detail.totalTaxAmount(),
            detail.totalTaxIncludedAmount(),
            detail.submitTime(),
            detail.acceptedFlag(),
            lineMapper.selectByQuotation(query.tenantId(), query.quotationId())
        );
    }

    @Override
    @Transactional
    public QuotationVO create(String tenantId, String operator, QuotationSaveDTO request) {
        quotationMapper.insertQuotation(tenantId, operator, request);
        QuotationVO created = quotationMapper.selectList(new QuotationQueryDTO(tenantId, null, operator, null, request.inquiryId(), request.supplierId(), null, false))
            .stream()
            .findFirst()
            .orElse(null);
        if (created == null) {
            return null;
        }
        if (request.lines() != null && !request.lines().isEmpty()) {
            lineMapper.clearLines(tenantId, created.quotationId(), operator);
            lineMapper.replaceLines(tenantId, created.quotationId(), operator, request.lines());
        }
        return detail(new QuotationQueryDTO(tenantId, null, operator, created.quotationId(), null, null, null, false));
    }

    @Override
    @Transactional
    public QuotationVO update(String tenantId, String quotationId, String operator, QuotationSaveDTO request) {
        quotationMapper.updateQuotation(tenantId, quotationId, operator, request);
        if (request.lines() != null) {
            lineMapper.clearLines(tenantId, quotationId, operator);
        }
        if (request.lines() != null && !request.lines().isEmpty()) {
            lineMapper.replaceLines(tenantId, quotationId, operator, request.lines());
        }
        return quotationMapper.selectDetail(new QuotationQueryDTO(tenantId, null, operator, quotationId, null, null, null, false));
    }

    @Override
    @Transactional
    public QuotationVO submit(String tenantId, String quotationId, String operator, QuotationSubmitDTO request) {
        quotationMapper.updateStatus(tenantId, quotationId, "SUBMITTED", operator);
        return quotationMapper.selectDetail(new QuotationQueryDTO(tenantId, null, operator, quotationId, null, null, null, false));
    }

    @Override
    @Transactional
    public QuotationVO withdraw(String tenantId, String quotationId, String operator) {
        quotationMapper.updateStatus(tenantId, quotationId, "WITHDRAWN", operator);
        return quotationMapper.selectDetail(new QuotationQueryDTO(tenantId, null, operator, quotationId, null, null, null, false));
    }

    private void guardSupplierScope(QuotationQueryDTO query) {
        if (!Boolean.TRUE.equals(query.supplierScoped())) {
            return;
        }
        if (query.userId() == null || quotationMapper.countSupplierAccess(query.tenantId(), query.quotationId(), query.userId()) <= 0) {
            throw new IllegalArgumentException("Supplier quotation scope denied");
        }
    }
}
