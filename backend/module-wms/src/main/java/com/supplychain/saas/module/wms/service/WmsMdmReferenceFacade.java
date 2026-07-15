package com.supplychain.saas.module.wms.service;

import com.supplychain.saas.module.wms.vo.WmsMdmReferenceVO;
import java.util.List;

public interface WmsMdmReferenceFacade {

    List<WmsMdmReferenceVO> options(String referenceType, String tenantId, String keyword);

    List<WmsMdmReferenceVO> referencesFor(String resource, String tenantId);
}
