package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.QuotationQueryDTO;
import com.supplychain.saas.module.srm.dto.QuotationSaveDTO;
import com.supplychain.saas.module.srm.dto.QuotationSubmitDTO;
import com.supplychain.saas.module.srm.vo.QuotationVO;
import java.util.List;

public interface SrmQuotationService {

    List<QuotationVO> list(QuotationQueryDTO query);

    QuotationVO detail(QuotationQueryDTO query);

    QuotationVO create(String tenantId, String operator, QuotationSaveDTO request);

    QuotationVO update(String tenantId, String quotationId, String operator, QuotationSaveDTO request);

    QuotationVO submit(String tenantId, String quotationId, String operator, QuotationSubmitDTO request);

    QuotationVO withdraw(String tenantId, String quotationId, String operator);
}
