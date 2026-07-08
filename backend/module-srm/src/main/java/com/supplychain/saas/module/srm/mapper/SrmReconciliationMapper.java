package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.ReconciliationQueryDTO;
import com.supplychain.saas.module.srm.dto.ReconciliationSaveDTO;
import com.supplychain.saas.module.srm.vo.ReconciliationVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmReconciliationMapper {

    List<ReconciliationVO> selectList(@Param("query") ReconciliationQueryDTO query);

    List<ReconciliationVO> selectPage(@Param("query") ReconciliationQueryDTO query, @Param("offset") int offset, @Param("limit") int limit);

    long countList(@Param("query") ReconciliationQueryDTO query);

    ReconciliationVO selectDetail(@Param("query") ReconciliationQueryDTO query);

    int insertReconciliation(@Param("tenantId") String tenantId, @Param("operator") String operator, @Param("request") ReconciliationSaveDTO request);

    int updateStatus(@Param("tenantId") String tenantId, @Param("reconciliationId") String reconciliationId, @Param("status") String status, @Param("operator") String operator, @Param("remark") String remark);
}
