package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.InvoiceQueryDTO;
import com.supplychain.saas.module.srm.dto.InvoiceSaveDTO;
import com.supplychain.saas.module.srm.vo.InvoiceVO;
import java.util.List;

public interface SrmInvoiceService {

    List<InvoiceVO> list(InvoiceQueryDTO query);

    InvoiceVO detail(InvoiceQueryDTO query);

    InvoiceVO create(String tenantId, String operator, InvoiceSaveDTO request);

    InvoiceVO update(String tenantId, String invoiceId, String operator, InvoiceSaveDTO request);

    InvoiceVO voidInvoice(String tenantId, String invoiceId, String operator);
}
