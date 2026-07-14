package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.mapper.SrmModuleLicenseMapper;
import com.supplychain.saas.module.srm.vo.SrmFeaturePermissionVO;
import com.supplychain.saas.module.srm.vo.SrmModuleLicenseVO;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class SrmModuleLicenseServiceImpl implements SrmModuleLicenseService {

    private final SrmModuleLicenseMapper moduleLicenseMapper;

    public SrmModuleLicenseServiceImpl(SrmModuleLicenseMapper moduleLicenseMapper) {
        this.moduleLicenseMapper = moduleLicenseMapper;
    }

    @Override
    public SrmModuleLicenseVO current(String tenantId) {
        List<SrmFeaturePermissionVO> features = features(tenantId);
        SrmModuleLicenseVO license = moduleLicenseMapper.selectCurrent(tenantId);
        if (license == null) {
            return new SrmModuleLicenseVO(tenantId, null, null, null, "SRM", "供应商协同 SRM", false, null, "租户未开通 SRM", features);
        }
        return new SrmModuleLicenseVO(
            license.tenantId(),
            license.tenantCode(),
            license.packageId(),
            license.packageName(),
            license.moduleCode() == null ? "SRM" : license.moduleCode(),
            license.moduleName() == null ? "供应商协同 SRM" : license.moduleName(),
            Boolean.TRUE.equals(license.enabled()),
            license.expireTime(),
            license.remark(),
            features
        );
    }

    @Override
    public List<SrmFeaturePermissionVO> features(String tenantId) {
        if (tenantId == null || tenantId.isBlank()) {
            return List.of();
        }
        return moduleLicenseMapper.selectFeatures(tenantId);
    }
}
