package com.supplychain.saas.module.srm.vo;

import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.AutomapConstructor;

public record SrmModuleLicenseVO(
    String tenantId,
    String tenantCode,
    String packageId,
    String packageName,
    String moduleCode,
    String moduleName,
    Boolean enabled,
    LocalDate expireTime,
    String remark,
    List<SrmFeaturePermissionVO> features
) {
    @AutomapConstructor
    public SrmModuleLicenseVO(
        String tenantId,
        String tenantCode,
        String packageId,
        String packageName,
        String moduleCode,
        String moduleName,
        Boolean enabled,
        LocalDate expireTime,
        String remark
    ) {
        this(tenantId, tenantCode, packageId, packageName, moduleCode, moduleName, enabled, expireTime, remark, List.of());
    }
}
