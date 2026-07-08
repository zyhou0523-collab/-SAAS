package com.supplychain.saas.platform.common.api;

import java.util.List;

public record PageResult<T>(
    List<T> list,
    long total,
    int pageNum,
    int pageSize
) {
    private static final int DEFAULT_PAGE_NUM = 1;
    private static final int DEFAULT_PAGE_SIZE = 10;
    private static final int MAX_PAGE_SIZE = 100;

    public static <T> PageResult<T> of(List<T> list, long total, Integer pageNum, Integer pageSize) {
        return new PageResult<>(list == null ? List.of() : list, total, normalizePageNum(pageNum), normalizePageSize(pageSize));
    }

    public static int normalizePageNum(Integer pageNum) {
        return pageNum == null || pageNum < 1 ? DEFAULT_PAGE_NUM : pageNum;
    }

    public static int normalizePageSize(Integer pageSize) {
        if (pageSize == null || pageSize < 1) {
            return DEFAULT_PAGE_SIZE;
        }
        return Math.min(pageSize, MAX_PAGE_SIZE);
    }

    public static int offset(Integer pageNum, Integer pageSize) {
        return (normalizePageNum(pageNum) - 1) * normalizePageSize(pageSize);
    }
}
