package com.supplychain.saas.platform.permission.domain.entity;

public record PlatformMenuEntity(
    String menuId,
    String parentId,
    String menuName,
    String path,
    String moduleCode,
    String permissionCode,
    String menuType,
    Integer sortOrder,
    String status
) {
}
