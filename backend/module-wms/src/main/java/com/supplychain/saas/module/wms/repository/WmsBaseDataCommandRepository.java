package com.supplychain.saas.module.wms.repository;

import com.supplychain.saas.module.wms.dto.WmsAreaUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsLocationUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsWarehouseUpsertRequest;
import com.supplychain.saas.module.wms.vo.WmsCommandResultVO;

public interface WmsBaseDataCommandRepository {

    WmsCommandResultVO createWarehouse(String tenantId, WmsWarehouseUpsertRequest request);

    WmsCommandResultVO updateWarehouse(String tenantId, String id, WmsWarehouseUpsertRequest request);

    WmsCommandResultVO changeWarehouseStatus(String tenantId, String id, String status);

    WmsCommandResultVO createArea(String tenantId, WmsAreaUpsertRequest request);

    WmsCommandResultVO updateArea(String tenantId, String id, WmsAreaUpsertRequest request);

    WmsCommandResultVO changeAreaStatus(String tenantId, String id, String status);

    WmsCommandResultVO createLocation(String tenantId, WmsLocationUpsertRequest request);

    WmsCommandResultVO updateLocation(String tenantId, String id, WmsLocationUpsertRequest request);

    WmsCommandResultVO changeLocationStatus(String tenantId, String id, String status);

    String mode();
}
