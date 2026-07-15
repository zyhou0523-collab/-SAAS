package com.supplychain.saas.module.wms.mapper;

import com.supplychain.saas.module.wms.query.WmsPageQuery;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.SelectProvider;

@Mapper
public interface WmsPersistenceReadModelMapper {

    @SelectProvider(type = WmsPersistenceReadModelSqlProvider.class, method = "selectRows")
    List<Map<String, Object>> selectRows(
        @Param("resource") String resource,
        @Param("query") WmsPageQuery query,
        @Param("offset") int offset,
        @Param("pageSize") int pageSize
    );

    @SelectProvider(type = WmsPersistenceReadModelSqlProvider.class, method = "countRows")
    Long countRows(@Param("resource") String resource, @Param("query") WmsPageQuery query);

    @SelectProvider(type = WmsPersistenceReadModelSqlProvider.class, method = "selectDetail")
    Map<String, Object> selectDetail(
        @Param("resource") String resource,
        @Param("id") String id,
        @Param("tenantId") String tenantId
    );
}
