package com.supplychain.saas.module.wms.repository;

import com.supplychain.saas.module.wms.mapper.WmsPersistenceReadModelMapper;
import com.supplychain.saas.module.wms.query.WmsPageQuery;
import com.supplychain.saas.module.wms.vo.WmsReadModelRowVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

@Repository
@Profile({"dev", "test", "prod"})
public class WmsPersistenceReadModelRepository implements WmsReadModelRepository {

    private final WmsPersistenceReadModelMapper mapper;

    public WmsPersistenceReadModelRepository(WmsPersistenceReadModelMapper mapper) {
        this.mapper = mapper;
    }

    @Override
    public PageResult<WmsReadModelRowVO> list(String resource, WmsPageQuery query) {
        int pageNum = PageResult.normalizePageNum(query.pageNum());
        int pageSize = PageResult.normalizePageSize(query.pageSize());
        int offset = PageResult.offset(pageNum, pageSize);
        List<WmsReadModelRowVO> rows = mapper.selectRows(resource, query, offset, pageSize).stream()
            .map(this::toRow)
            .toList();
        long total = Optional.ofNullable(mapper.countRows(resource, query)).orElse(0L);
        return PageResult.of(rows, total, pageNum, pageSize);
    }

    @Override
    public Optional<WmsReadModelRowVO> detail(String resource, String id, String tenantId) {
        return Optional.ofNullable(mapper.selectDetail(resource, id, tenantId)).map(this::toRow);
    }

    @Override
    public String mode() {
        return "MYSQL_PERSISTENCE_READ_MODEL";
    }

    private WmsReadModelRowVO toRow(Map<String, Object> value) {
        return new WmsReadModelRowVO(
            text(value, "resource"),
            text(value, "id"),
            text(value, "code"),
            text(value, "name"),
            text(value, "tenantId"),
            text(value, "status"),
            text(value, "warehouseCode"),
            text(value, "warehouseName"),
            text(value, "areaCode"),
            text(value, "areaName"),
            text(value, "locationCode"),
            text(value, "locationName"),
            text(value, "materialCode"),
            text(value, "materialName"),
            text(value, "unitCode"),
            decimal(value, "totalQty"),
            decimal(value, "availableQty"),
            decimal(value, "allocatedQty"),
            decimal(value, "frozenQty"),
            text(value, "batchNo"),
            text(value, "snCode"),
            text(value, "sourceModule"),
            text(value, "sourceBusinessNo"),
            text(value, "supplierCode"),
            text(value, "supplierName"),
            text(value, "customerCode"),
            text(value, "customerName"),
            text(value, "businessDate"),
            mdmRefs(value),
            text(value, "remark")
        );
    }

    private Map<String, String> mdmRefs(Map<String, Object> value) {
        Map<String, String> refs = new LinkedHashMap<>();
        put(refs, "warehouseId", value.get("warehouseId"));
        put(refs, "areaId", value.get("areaId"));
        put(refs, "locationId", value.get("locationId"));
        put(refs, "materialId", value.get("materialId"));
        put(refs, "supplierId", value.get("supplierId"));
        put(refs, "customerId", value.get("customerId"));
        put(refs, "mdmWarehouseId", value.get("mdmWarehouseId"));
        return refs;
    }

    private static void put(Map<String, String> refs, String key, Object value) {
        if (value != null && !String.valueOf(value).isBlank()) {
            refs.put(key, String.valueOf(value));
        }
    }

    private static String text(Map<String, Object> value, String key) {
        Object raw = value.get(key);
        return raw == null ? null : String.valueOf(raw);
    }

    private static BigDecimal decimal(Map<String, Object> value, String key) {
        Object raw = value.get(key);
        if (raw == null) {
            return null;
        }
        if (raw instanceof BigDecimal decimal) {
            return decimal;
        }
        if (raw instanceof Number number) {
            return BigDecimal.valueOf(number.doubleValue());
        }
        String text = Objects.toString(raw, "");
        return text.isBlank() ? null : new BigDecimal(text);
    }
}
