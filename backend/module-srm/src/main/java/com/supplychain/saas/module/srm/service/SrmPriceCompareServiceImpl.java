package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.PriceCompareQueryDTO;
import com.supplychain.saas.module.srm.dto.PriceRecommendDTO;
import com.supplychain.saas.module.srm.mapper.SrmPriceCompareMapper;
import com.supplychain.saas.module.srm.vo.PriceCompareVO;
import org.springframework.stereotype.Service;

@Service
public class SrmPriceCompareServiceImpl implements SrmPriceCompareService {

    private final SrmPriceCompareMapper priceCompareMapper;

    public SrmPriceCompareServiceImpl(SrmPriceCompareMapper priceCompareMapper) {
        this.priceCompareMapper = priceCompareMapper;
    }

    @Override
    public PriceCompareVO compare(PriceCompareQueryDTO query) {
        if (Boolean.TRUE.equals(query.supplierScoped())) {
            throw new IllegalArgumentException("Supplier user cannot access price comparison");
        }
        return priceCompareMapper.selectCompare(query);
    }

    @Override
    public PriceCompareVO recommend(String tenantId, String operator, PriceRecommendDTO request) {
        priceCompareMapper.upsertRecommendation(tenantId, operator, request);
        return priceCompareMapper.selectCompare(new PriceCompareQueryDTO(tenantId, null, operator, request.inquiryId(), false));
    }
}
