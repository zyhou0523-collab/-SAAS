package com.supplychain.saas.platform.tenant.infrastructure.mapper;

import com.supplychain.saas.platform.tenant.domain.entity.PlatformPackageEntity;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface PlatformPackageMapper {

    @Select("""
        select package_id, package_name, module_codes, user_limit, supplier_limit,
               warehouse_limit, valid_days, status
          from platform_package
         order by valid_days, user_limit
        """)
    List<PlatformPackageEntity> selectPackages();
}
