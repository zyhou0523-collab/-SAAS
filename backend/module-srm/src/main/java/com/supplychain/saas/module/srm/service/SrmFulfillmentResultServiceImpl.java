package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.FulfillmentExternalCallbackDTO;
import com.supplychain.saas.module.srm.dto.FulfillmentResultQueryDTO;
import com.supplychain.saas.module.srm.dto.FulfillmentResultSaveDTO;
import com.supplychain.saas.module.srm.mapper.SrmFulfillmentResultLineMapper;
import com.supplychain.saas.module.srm.mapper.SrmFulfillmentResultMapper;
import com.supplychain.saas.module.srm.vo.FulfillmentResultVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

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
    public PageResult<FulfillmentResultVO> page(FulfillmentResultQueryDTO query, Integer pageNum, Integer pageSize) {
        int normalizedPageSize = PageResult.normalizePageSize(pageSize);
        return PageResult.of(
            fulfillmentResultMapper.selectPage(query, PageResult.offset(pageNum, pageSize), normalizedPageSize),
            fulfillmentResultMapper.countList(query),
            pageNum,
            pageSize
        );
    }

    @Override
    public List<FulfillmentResultVO> exceptions(FulfillmentResultQueryDTO query) {
        return fulfillmentResultMapper.selectExceptions(query);
    }

    @Override
    public FulfillmentResultVO detail(FulfillmentResultQueryDTO query) {
        FulfillmentResultVO detail = fulfillmentResultMapper.selectDetail(query);
        if (detail == null) {
            return null;
        }
        return new FulfillmentResultVO(
            detail.fulfillmentResultId(),
            detail.tenantId(),
            detail.fulfillmentResultNo(),
            detail.fulfillmentSource(),
            detail.fulfillmentSourceName(),
            detail.sourceSystem(),
            detail.sourceBusinessNo(),
            detail.deliveryNoticeId(),
            detail.deliveryNoticeNo(),
            detail.purchaseOrderId(),
            detail.purchaseOrderNo(),
            detail.supplierId(),
            detail.supplierCode(),
            detail.supplierName(),
            detail.fulfillmentStatus(),
            detail.fulfillmentStatusName(),
            detail.totalDeliveredQty(),
            detail.totalConfirmedQty(),
            detail.totalExceptionQty(),
            detail.exceptionReason(),
            detail.fulfillmentTime(),
            detail.operator(),
            fulfillmentResultLineMapper.selectByResult(query.tenantId(), query.fulfillmentResultId()),
            detail.createTime(),
            detail.remark()
        );
    }

    @Override
    @Transactional
    public FulfillmentResultVO create(String tenantId, String operator, FulfillmentResultSaveDTO request) {
        fulfillmentResultMapper.insertFulfillmentResult(tenantId, operator, request);
        if (request.lines() != null && !request.lines().isEmpty()) {
            fulfillmentResultLineMapper.clearLines(tenantId, request.fulfillmentResultId(), operator);
            fulfillmentResultLineMapper.replaceLines(tenantId, request.fulfillmentResultId(), operator, request.lines());
        }
        fulfillmentResultLineMapper.applyFulfillmentProgress(tenantId, request.fulfillmentResultId(), operator);
        return fulfillmentResultMapper.selectDetail(new FulfillmentResultQueryDTO(tenantId, null, operator, request.fulfillmentResultId(), null, null, null, null, null, null, false));
    }

    @Override
    @Transactional
    public FulfillmentResultVO externalCallback(String tenantId, String operator, FulfillmentExternalCallbackDTO request) {
        String effectiveTenantId = tenantId != null && !tenantId.isBlank() ? tenantId : request.tenantId();
        fulfillmentResultMapper.insertExternalCallback(effectiveTenantId, operator, request);
        return fulfillmentResultMapper.selectLatestBySourceBusinessNo(effectiveTenantId, request.sourceBusinessNo());
    }
}
