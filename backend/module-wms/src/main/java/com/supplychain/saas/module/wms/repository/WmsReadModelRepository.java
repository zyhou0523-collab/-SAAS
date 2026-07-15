package com.supplychain.saas.module.wms.repository;

import com.supplychain.saas.module.wms.query.WmsPageQuery;
import com.supplychain.saas.module.wms.vo.WmsReadModelRowVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.util.Optional;

public interface WmsReadModelRepository {

    PageResult<WmsReadModelRowVO> list(String resource, WmsPageQuery query);

    Optional<WmsReadModelRowVO> detail(String resource, String id, String tenantId);

    String mode();
}
