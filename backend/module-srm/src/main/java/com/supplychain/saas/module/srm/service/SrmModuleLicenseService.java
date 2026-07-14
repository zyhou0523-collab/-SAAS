package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.vo.SrmFeaturePermissionVO;
import com.supplychain.saas.module.srm.vo.SrmModuleLicenseVO;
import java.util.List;

public interface SrmModuleLicenseService {

    SrmModuleLicenseVO current(String tenantId);

    List<SrmFeaturePermissionVO> features(String tenantId);
}
