package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.dto.InvoiceQueryDTO;
import com.supplychain.saas.module.srm.dto.InvoiceSaveDTO;
import com.supplychain.saas.module.srm.vo.InvoiceVO;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SrmInvoiceMapper {

    List<InvoiceVO> selectList(@Param("query") InvoiceQueryDTO query);

    List<InvoiceVO> selectPage(@Param("query") InvoiceQueryDTO query, @Param("offset") int offset, @Param("limit") int limit);

    long countList(@Param("query") InvoiceQueryDTO query);

    InvoiceVO selectDetail(@Param("query") InvoiceQueryDTO query);

    int insertInvoice(@Param("tenantId") String tenantId, @Param("operator") String operator, @Param("request") InvoiceSaveDTO request);

    int updateInvoice(@Param("tenantId") String tenantId, @Param("invoiceId") String invoiceId, @Param("operator") String operator, @Param("request") InvoiceSaveDTO request);

    int updateStatus(@Param("tenantId") String tenantId, @Param("invoiceId") String invoiceId, @Param("status") String status, @Param("operator") String operator);
}
