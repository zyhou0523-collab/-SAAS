package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.InvoiceQueryDTO;
import com.supplychain.saas.module.srm.dto.InvoiceSaveDTO;
import com.supplychain.saas.module.srm.mapper.SrmInvoiceMapper;
import com.supplychain.saas.module.srm.vo.InvoiceVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SrmInvoiceServiceImpl implements SrmInvoiceService {

    private final SrmInvoiceMapper invoiceMapper;

    public SrmInvoiceServiceImpl(SrmInvoiceMapper invoiceMapper) {
        this.invoiceMapper = invoiceMapper;
    }

    @Override
    public List<InvoiceVO> list(InvoiceQueryDTO query) {
        return invoiceMapper.selectList(query);
    }

    @Override
    public PageResult<InvoiceVO> page(InvoiceQueryDTO query, Integer pageNum, Integer pageSize) {
        int normalizedPageSize = PageResult.normalizePageSize(pageSize);
        return PageResult.of(
            invoiceMapper.selectPage(query, PageResult.offset(pageNum, pageSize), normalizedPageSize),
            invoiceMapper.countList(query),
            pageNum,
            pageSize
        );
    }

    @Override
    public InvoiceVO detail(InvoiceQueryDTO query) {
        return invoiceMapper.selectDetail(query);
    }

    @Override
    @Transactional
    public InvoiceVO create(String tenantId, String operator, InvoiceSaveDTO request) {
        invoiceMapper.insertInvoice(tenantId, operator, request);
        return invoiceMapper.selectDetail(new InvoiceQueryDTO(tenantId, null, operator, request.invoiceId(), null, null, null, false));
    }

    @Override
    @Transactional
    public InvoiceVO update(String tenantId, String invoiceId, String operator, InvoiceSaveDTO request) {
        invoiceMapper.updateInvoice(tenantId, invoiceId, operator, request);
        return invoiceMapper.selectDetail(new InvoiceQueryDTO(tenantId, null, operator, invoiceId, null, null, null, false));
    }

    @Override
    @Transactional
    public InvoiceVO voidInvoice(String tenantId, String invoiceId, String operator) {
        invoiceMapper.updateStatus(tenantId, invoiceId, "VOIDED", operator);
        return invoiceMapper.selectDetail(new InvoiceQueryDTO(tenantId, null, operator, invoiceId, null, null, null, false));
    }
}
