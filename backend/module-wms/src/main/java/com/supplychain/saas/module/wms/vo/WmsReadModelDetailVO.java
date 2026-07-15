package com.supplychain.saas.module.wms.vo;

import java.util.List;
import java.util.Map;

public record WmsReadModelDetailVO(
    WmsReadModelRowVO header,
    List<WmsReadModelRowVO> lines,
    List<WmsMdmReferenceVO> references,
    Map<String, String> attributes
) {
}
