package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.FulfillmentExternalCallbackDTO;
import com.supplychain.saas.module.srm.dto.FulfillmentResultQueryDTO;
import com.supplychain.saas.module.srm.dto.FulfillmentResultSaveDTO;
import com.supplychain.saas.module.srm.mapper.SrmFulfillmentResultLineMapper;
import com.supplychain.saas.module.srm.mapper.SrmFulfillmentResultMapper;
import com.supplychain.saas.module.srm.vo.FulfillmentResultVO;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class SrmFulfillmentResultServiceImpl implements SrmFulfillmentResultService {

    private final SrmFulfillmentResultMapper fulfillmentResultMapper;
    private final SrmFulfillmentResultLineMapper fulfillmentResultLineMapper;

    public SrmFulfillmentResultServiceImpl(
        SrmFulfillmentResultMapper fulfillmentResultMapper,
        SrmFulfillmentResultLineMapper fulfillmentResultLineMapper
    ) {
        this.fulfillmentResultMapper = fulfillmentResultMapper;
        this.fulfillmentResultLineMapper = fulfillmentResultLineMapper;
    }

    @Override
    public List<FulfillmentResultVO> list(FulfillmentResultQueryDTO query) {
        return fulfillmentResultMapper.selectList(query);
    }

    @Override
    public List<FulfillmentResultVO> exceptions(FulfillmentResultQueryDTO query) {
        return fulfillmentResultMapper.selectExceptions(query);
    }

    @Override
    public FulfillmentResultVO detail(FulfillmentResultQueryDTO query) {
        return fulfillmentResultMapper.selectDetail(query);
    }

    @Override
    public FulfillmentResultVO create(String tenantId, String operator, FulfillmentResultSaveDTO request) {
        fulfillmentResultMapper.insertFulfillmentResult(tenantId, operator, request);
        if (request.lines() != null) {
            fulfillmentResultLineMapper.replaceLines(tenantId, request.fulfillmentResultId(), operator, request.lines());
        }
        fulfillmentResultLineMapper.applyFulfillmentProgress(tenantId, request.fulfillmentResultId(), operator);
        return fulfillmentResultMapper.selectDetail(new FulfillmentResultQueryDTO(tenantId, null, operator, request.fulfillmentResultId(), null, null, null, null, null, null, false));
    }

    @Override
    public FulfillmentResultVO externalCallback(String tenantId, String operator, FulfillmentExternalCallbackDTO request) {
        String effectiveTenantId = tenantId != null && !tenantId.isBlank() ? tenantId : request.tenantId();
        fulfillmentResultMapper.insertExternalCallback(effectiveTenantId, operator, request);
        return fulfillmentResultMapper.selectLatestBySourceBusinessNo(effectiveTenantId, request.sourceBusinessNo());
    }
}
