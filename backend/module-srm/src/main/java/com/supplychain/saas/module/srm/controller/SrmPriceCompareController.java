package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.dto.PriceCompareQueryDTO;
import com.supplychain.saas.module.srm.dto.PriceRecommendDTO;
import com.supplychain.saas.module.srm.service.SrmPriceCompareService;
import com.supplychain.saas.module.srm.vo.PriceCompareVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/srm/price-compare")
public class SrmPriceCompareController {

    private final SrmPriceCompareService priceCompareService;

    public SrmPriceCompareController(SrmPriceCompareService priceCompareService) {
        this.priceCompareService = priceCompareService;
    }

    @GetMapping
    public ApiResult<PriceCompareVO> latestCompare(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope
    ) {
        return ApiResult.ok(priceCompareService.compare(new PriceCompareQueryDTO(tenantId, userId, username, null, supplierScoped(dataScope))));
    }

    @GetMapping("/{inquiryId}")
    public ApiResult<PriceCompareVO> compare(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-User-Id", required = false) String userId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @RequestHeader(value = "X-Data-Scope", required = false) String dataScope,
        @PathVariable String inquiryId
    ) {
        return ApiResult.ok(priceCompareService.compare(new PriceCompareQueryDTO(tenantId, userId, username, inquiryId, supplierScoped(dataScope))));
    }

    @PostMapping("/{inquiryId}/recommend")
    public ApiResult<PriceCompareVO> recommend(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Username", required = false) String username,
        @PathVariable String inquiryId,
        @RequestBody PriceRecommendDTO request
    ) {
        PriceRecommendDTO normalized = new PriceRecommendDTO(
            inquiryId,
            request.inquiryLineId(),
            request.supplierId(),
            request.quotationId(),
            request.quotationLineId(),
            request.recommendedPrice(),
            request.recommendedTaxIncludedPrice(),
            request.recommendRemark()
        );
        return ApiResult.ok(priceCompareService.recommend(tenantId, username, normalized));
    }

    private boolean supplierScoped(String dataScope) {
        return "SUPPLIER".equalsIgnoreCase(dataScope);
    }
}
