package com.supplychain.saas.module.wms.service;

import com.supplychain.saas.module.wms.dto.WmsAreaUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsLocationUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsWarehouseUpsertRequest;
import com.supplychain.saas.module.wms.vo.WmsCommandResultVO;

public interface WmsBaseDataCommandService {

    WmsCommandResultVO createWarehouse(String tenantId, WmsWarehouseUpsertRequest request);

    WmsCommandResultVO updateWarehouse(String tenantId, String id, WmsWarehouseUpsertRequest request);

    WmsCommandResultVO enableWarehouse(String tenantId, String id);

    WmsCommandResultVO disableWarehouse(String tenantId, String id);

    WmsCommandResultVO createArea(String tenantId, WmsAreaUpsertRequest request);

    WmsCommandResultVO updateArea(String tenantId, String id, WmsAreaUpsertRequest request);

    WmsCommandResultVO enableArea(String tenantId, String id);

    WmsCommandResultVO disableArea(String tenantId, String id);

    WmsCommandResultVO createLocation(String tenantId, WmsLocationUpsertRequest request);

    WmsCommandResultVO updateLocation(String tenantId, String id, WmsLocationUpsertRequest request);

    WmsCommandResultVO enableLocation(String tenantId, String id);

    WmsCommandResultVO disableLocation(String tenantId, String id);
}
