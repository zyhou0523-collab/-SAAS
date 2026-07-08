package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.FulfillmentExternalCallbackDTO;
import com.supplychain.saas.module.srm.dto.FulfillmentResultQueryDTO;
import com.supplychain.saas.module.srm.dto.FulfillmentResultSaveDTO;
import com.supplychain.saas.module.srm.vo.FulfillmentResultVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;

public interface SrmFulfillmentResultService {

    List<FulfillmentResultVO> list(FulfillmentResultQueryDTO query);

    PageResult<FulfillmentResultVO> page(FulfillmentResultQueryDTO query, Integer pageNum, Integer pageSize);

    List<FulfillmentResultVO> exceptions(FulfillmentResultQueryDTO query);

    FulfillmentResultVO detail(FulfillmentResultQueryDTO query);

    FulfillmentResultVO create(String tenantId, String operator, FulfillmentResultSaveDTO request);

    FulfillmentResultVO externalCallback(String tenantId, String operator, FulfillmentExternalCallbackDTO request);
}
