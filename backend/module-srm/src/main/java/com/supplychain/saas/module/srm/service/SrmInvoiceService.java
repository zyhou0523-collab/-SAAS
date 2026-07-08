package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.InvoiceQueryDTO;
import com.supplychain.saas.module.srm.dto.InvoiceSaveDTO;
import com.supplychain.saas.module.srm.vo.InvoiceVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;

public interface SrmInvoiceService {

    List<InvoiceVO> list(InvoiceQueryDTO query);

    PageResult<InvoiceVO> page(InvoiceQueryDTO query, Integer pageNum, Integer pageSize);

    InvoiceVO detail(InvoiceQueryDTO query);

    InvoiceVO create(String tenantId, String operator, InvoiceSaveDTO request);

    InvoiceVO update(String tenantId, String invoiceId, String operator, InvoiceSaveDTO request);

    InvoiceVO voidInvoice(String tenantId, String invoiceId, String operator);
}
