package com.supplychain.saas.platform.mdm.application.service;

import com.supplychain.saas.platform.mdm.domain.entity.MdmCustomerEntity;
import com.supplychain.saas.platform.mdm.domain.entity.MdmMaterialEntity;
import com.supplychain.saas.platform.mdm.domain.entity.MdmSupplierEntity;
import com.supplychain.saas.platform.mdm.domain.entity.MdmWarehouseEntity;
import java.util.List;

public interface MdmMasterDataQueryService {

    List<MdmSupplierEntity> listSuppliers(String tenantId);

    List<MdmCustomerEntity> listCustomers(String tenantId);

    List<MdmMaterialEntity> listMaterials(String tenantId);

    List<MdmWarehouseEntity> listWarehouses(String tenantId);
}
