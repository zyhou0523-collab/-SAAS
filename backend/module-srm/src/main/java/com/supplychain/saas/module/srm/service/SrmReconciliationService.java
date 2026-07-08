package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.ReconciliationQueryDTO;
import com.supplychain.saas.module.srm.dto.ReconciliationSaveDTO;
import com.supplychain.saas.module.srm.vo.ReconciliationVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;

public interface SrmReconciliationService {

    List<ReconciliationVO> list(ReconciliationQueryDTO query);

    PageResult<ReconciliationVO> page(ReconciliationQueryDTO query, Integer pageNum, Integer pageSize);

    ReconciliationVO detail(ReconciliationQueryDTO query);

    ReconciliationVO create(String tenantId, String operator, ReconciliationSaveDTO request);

    ReconciliationVO submit(String tenantId, String reconciliationId, String operator);

    ReconciliationVO supplierConfirm(String tenantId, String reconciliationId, String operator, String remark);

    ReconciliationVO reject(String tenantId, String reconciliationId, String operator, String reason);

    ReconciliationVO close(String tenantId, String reconciliationId, String operator);
}
