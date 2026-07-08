package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.InquiryPublishDTO;
import com.supplychain.saas.module.srm.dto.InquiryQueryDTO;
import com.supplychain.saas.module.srm.dto.InquirySaveDTO;
import com.supplychain.saas.module.srm.vo.InquiryVO;
import com.supplychain.saas.module.srm.vo.SupplierVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;

public interface SrmInquiryService {

    List<InquiryVO> list(InquiryQueryDTO query);

    PageResult<InquiryVO> page(InquiryQueryDTO query, Integer pageNum, Integer pageSize);

    InquiryVO detail(InquiryQueryDTO query);

    InquiryVO create(String tenantId, String operator, InquirySaveDTO request);

    InquiryVO update(String tenantId, String inquiryId, String operator, InquirySaveDTO request);

    InquiryVO publish(String tenantId, String inquiryId, String operator, InquiryPublishDTO request);

    InquiryVO close(String tenantId, String inquiryId, String operator);

    InquiryVO cancel(String tenantId, String inquiryId, String operator);

    List<SupplierVO> suppliers(InquiryQueryDTO query);
}
