package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.SupplierPortalQueryDTO;
import com.supplychain.saas.module.srm.vo.SupplierPortalDashboardVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalDeliveryNoticeVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalFulfillmentResultVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalInquiryVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalInvoiceVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalOrderVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalProfileVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalQualificationVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalQuotationVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalReconciliationVO;
import com.supplychain.saas.module.srm.vo.SupplierPortalTodoVO;
import com.supplychain.saas.platform.common.api.PageResult;

public interface SrmSupplierPortalService {

    SupplierPortalDashboardVO dashboard(SupplierPortalQueryDTO query);

    PageResult<SupplierPortalTodoVO> todos(SupplierPortalQueryDTO query);

    PageResult<SupplierPortalInquiryVO> inquiries(SupplierPortalQueryDTO query);

    PageResult<SupplierPortalQuotationVO> quotations(SupplierPortalQueryDTO query);

    PageResult<SupplierPortalOrderVO> purchaseOrders(SupplierPortalQueryDTO query);

    PageResult<SupplierPortalDeliveryNoticeVO> deliveryNotices(SupplierPortalQueryDTO query);

    PageResult<SupplierPortalFulfillmentResultVO> fulfillmentResults(SupplierPortalQueryDTO query);

    PageResult<SupplierPortalReconciliationVO> reconciliations(SupplierPortalQueryDTO query);

    PageResult<SupplierPortalInvoiceVO> invoices(SupplierPortalQueryDTO query);

    SupplierPortalProfileVO profile(SupplierPortalQueryDTO query);

    PageResult<SupplierPortalQualificationVO> qualifications(SupplierPortalQueryDTO query);
}
