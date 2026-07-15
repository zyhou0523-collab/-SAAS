package com.supplychain.saas.module.wms.service;

import com.supplychain.saas.module.wms.query.WmsPageQuery;
import com.supplychain.saas.module.wms.vo.WmsActionResultVO;
import com.supplychain.saas.module.wms.vo.WmsContractItemVO;
import com.supplychain.saas.module.wms.vo.WmsDashboardSummaryVO;
import com.supplychain.saas.module.wms.vo.WmsFeaturePermissionVO;
import com.supplychain.saas.module.wms.vo.WmsModuleLicenseVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;

public interface WmsContractService {

    WmsDashboardSummaryVO dashboardSummary(String tenantId);

    PageResult<WmsContractItemVO> list(String resource, String resourceName, WmsPageQuery query);

    WmsContractItemVO detail(String resource, String resourceName, String id, String tenantId);

    WmsActionResultVO action(String resource, String action);

    WmsModuleLicenseVO moduleLicense(String tenantId);

    List<WmsFeaturePermissionVO> features(String tenantId);
}
