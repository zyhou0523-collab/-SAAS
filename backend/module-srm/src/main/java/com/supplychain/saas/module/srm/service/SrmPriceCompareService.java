package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.PriceCompareQueryDTO;
import com.supplychain.saas.module.srm.dto.PriceRecommendDTO;
import com.supplychain.saas.module.srm.vo.PriceCompareVO;

public interface SrmPriceCompareService {

    PriceCompareVO compare(PriceCompareQueryDTO query);

    PriceCompareVO recommend(String tenantId, String operator, PriceRecommendDTO request);
}
