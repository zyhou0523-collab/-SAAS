package com.supplychain.saas.module.wms.service;

import com.supplychain.saas.module.wms.query.WmsPageQuery;
import com.supplychain.saas.module.wms.vo.WmsReadModelDetailVO;
import com.supplychain.saas.module.wms.vo.WmsReadModelRowVO;
import com.supplychain.saas.module.wms.vo.WmsStatusOptionVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.List;

public interface WmsReadModelService {

    PageResult<WmsReadModelRowVO> list(String resource, WmsPageQuery query);

    WmsReadModelDetailVO detail(String resource, String id, String tenantId);

    List<WmsStatusOptionVO> statusOptions(String resource);
}
