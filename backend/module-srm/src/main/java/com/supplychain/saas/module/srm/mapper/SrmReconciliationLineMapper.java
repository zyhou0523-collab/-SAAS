package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.vo.ReconciliationLineVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmReconciliationLineMapper {

    List<ReconciliationLineVO> selectByReconciliation(@Param("tenantId") String tenantId, @Param("reconciliationId") String reconciliationId);

    int generateLinesFromFulfillmentResults(
        @Param("tenantId") String tenantId,
        @Param("reconciliationId") String reconciliationId,
        @Param("fulfillmentResultIds") List<String> fulfillmentResultIds,
        @Param("operator") String operator
    );
}
