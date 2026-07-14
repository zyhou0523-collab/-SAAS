package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.DeliveryNoticeQueryDTO;
import com.supplychain.saas.module.srm.dto.FulfillmentResultQueryDTO;
import com.supplychain.saas.module.srm.dto.InquiryQueryDTO;
import com.supplychain.saas.module.srm.dto.InvoiceQueryDTO;
import com.supplychain.saas.module.srm.dto.PurchaseOrderQueryDTO;
import com.supplychain.saas.module.srm.dto.QuotationQueryDTO;
import com.supplychain.saas.module.srm.dto.ReconciliationQueryDTO;
import com.supplychain.saas.module.srm.dto.SupplierPortalQueryDTO;
import com.supplychain.saas.module.srm.dto.SupplierUserContext;
import com.supplychain.saas.module.srm.mapper.SrmSupplierPortalMapper;
import com.supplychain.saas.module.srm.vo.DeliveryNoticeVO;
import com.supplychain.saas.module.srm.vo.FulfillmentResultVO;
import com.supplychain.saas.module.srm.vo.InquiryVO;
import com.supplychain.saas.module.srm.vo.InvoiceVO;
import com.supplychain.saas.module.srm.vo.PurchaseOrderVO;
import com.supplychain.saas.module.srm.vo.QuotationVO;
import com.supplychain.saas.module.srm.vo.ReconciliationVO;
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
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import org.springframework.stereotype.Service;

@Service
public class SrmSupplierPortalServiceImpl implements SrmSupplierPortalService {

    private final SrmSupplierDataScopeService dataScopeService;
    private final SrmSupplierPortalMapper supplierPortalMapper;
    private final SrmInquiryService inquiryService;
    private final SrmQuotationService quotationService;
    private final SrmPurchaseOrderService purchaseOrderService;
    private final SrmDeliveryNoticeService deliveryNoticeService;
    private final SrmFulfillmentResultService fulfillmentResultService;
    private final SrmReconciliationService reconciliationService;
    private final SrmInvoiceService invoiceService;

    public SrmSupplierPortalServiceImpl(
        SrmSupplierDataScopeService dataScopeService,
        SrmSupplierPortalMapper supplierPortalMapper,
        SrmInquiryService inquiryService,
        SrmQuotationService quotationService,
        SrmPurchaseOrderService purchaseOrderService,
        SrmDeliveryNoticeService deliveryNoticeService,
        SrmFulfillmentResultService fulfillmentResultService,
        SrmReconciliationService reconciliationService,
        SrmInvoiceService invoiceService
    ) {
        this.dataScopeService = dataScopeService;
        this.supplierPortalMapper = supplierPortalMapper;
        this.inquiryService = inquiryService;
        this.quotationService = quotationService;
        this.purchaseOrderService = purchaseOrderService;
        this.deliveryNoticeService = deliveryNoticeService;
        this.fulfillmentResultService = fulfillmentResultService;
        this.reconciliationService = reconciliationService;
        this.invoiceService = invoiceService;
    }

    @Override
    public SupplierPortalDashboardVO dashboard(SupplierPortalQueryDTO query) {
        SupplierUserContext context = context(query);
        if (!context.hasSupplierBinding()) {
            return new SupplierPortalDashboardVO(query.tenantId(), List.of(), List.of(), 0, 0, 0, 0, 0, 0, 0, 0, List.of(), List.of(), List.of(), List.of());
        }
        Map<String, Object> counts = supplierPortalMapper.selectDashboardCounts(query.tenantId(), query.userId(), query.username());
        List<SupplierPortalTodoVO> todos = supplierPortalMapper.selectTodos(query.tenantId(), query.userId(), query.username(), 8);
        return new SupplierPortalDashboardVO(
            query.tenantId(),
            context.supplierIds(),
            context.supplierNames(),
            number(counts, "pendingInquiryQuoteCount"),
            number(counts, "pendingOrderConfirmCount"),
            number(counts, "quotationCount"),
            number(counts, "deliveryNoticeCount"),
            number(counts, "fulfillmentResultCount"),
            number(counts, "reconciliationCount"),
            number(counts, "invoiceCount"),
            number(counts, "alertCount"),
            todos,
            todos,
            purchaseOrders(new SupplierPortalQueryDTO(query.tenantId(), query.userId(), query.username(), null, null, 1, 5)).list(),
            reconciliations(new SupplierPortalQueryDTO(query.tenantId(), query.userId(), query.username(), null, null, 1, 5)).list()
        );
    }

    @Override
    public PageResult<SupplierPortalTodoVO> todos(SupplierPortalQueryDTO query) {
        SupplierUserContext context = context(query);
        if (!context.hasSupplierBinding()) {
            return empty(query);
        }
        List<SupplierPortalTodoVO> all = supplierPortalMapper.selectTodos(query.tenantId(), query.userId(), query.username(), 100);
        int pageNum = PageResult.normalizePageNum(query.pageNum());
        int pageSize = PageResult.normalizePageSize(query.pageSize());
        int from = Math.min((pageNum - 1) * pageSize, all.size());
        int to = Math.min(from + pageSize, all.size());
        return PageResult.of(all.subList(from, to), all.size(), pageNum, pageSize);
    }

    @Override
    public PageResult<SupplierPortalInquiryVO> inquiries(SupplierPortalQueryDTO query) {
        if (!context(query).hasSupplierBinding()) {
            return empty(query);
        }
        PageResult<InquiryVO> page = inquiryService.page(new InquiryQueryDTO(query.tenantId(), query.userId(), query.username(), null, query.keyword(), query.status(), true), query.pageNum(), query.pageSize());
        return map(page, this::toPortalInquiry);
    }

    @Override
    public PageResult<SupplierPortalQuotationVO> quotations(SupplierPortalQueryDTO query) {
        if (!context(query).hasSupplierBinding()) {
            return empty(query);
        }
        PageResult<QuotationVO> page = quotationService.page(new QuotationQueryDTO(query.tenantId(), query.userId(), query.username(), null, null, null, query.status(), true), query.pageNum(), query.pageSize());
        return map(page, this::toPortalQuotation);
    }

    @Override
    public PageResult<SupplierPortalOrderVO> purchaseOrders(SupplierPortalQueryDTO query) {
        if (!context(query).hasSupplierBinding()) {
            return empty(query);
        }
        PageResult<PurchaseOrderVO> page = purchaseOrderService.page(new PurchaseOrderQueryDTO(query.tenantId(), query.userId(), query.username(), null, query.keyword(), query.status(), null, true), query.pageNum(), query.pageSize());
        return map(page, this::toPortalOrder);
    }

    @Override
    public PageResult<SupplierPortalDeliveryNoticeVO> deliveryNotices(SupplierPortalQueryDTO query) {
        if (!context(query).hasSupplierBinding()) {
            return empty(query);
        }
        PageResult<DeliveryNoticeVO> page = deliveryNoticeService.page(new DeliveryNoticeQueryDTO(query.tenantId(), query.userId(), query.username(), null, query.keyword(), query.status(), null, null, true), query.pageNum(), query.pageSize());
        return map(page, this::toPortalDeliveryNotice);
    }

    @Override
    public PageResult<SupplierPortalFulfillmentResultVO> fulfillmentResults(SupplierPortalQueryDTO query) {
        if (!context(query).hasSupplierBinding()) {
            return empty(query);
        }
        PageResult<FulfillmentResultVO> page = fulfillmentResultService.page(new FulfillmentResultQueryDTO(query.tenantId(), query.userId(), query.username(), null, query.keyword(), query.status(), null, null, null, null, true), query.pageNum(), query.pageSize());
        return map(page, this::toPortalFulfillmentResult);
    }

    @Override
    public PageResult<SupplierPortalReconciliationVO> reconciliations(SupplierPortalQueryDTO query) {
        if (!context(query).hasSupplierBinding()) {
            return empty(query);
        }
        PageResult<ReconciliationVO> page = reconciliationService.page(new ReconciliationQueryDTO(query.tenantId(), query.userId(), query.username(), null, query.keyword(), query.status(), null, true), query.pageNum(), query.pageSize());
        return map(page, this::toPortalReconciliation);
    }

    @Override
    public PageResult<SupplierPortalInvoiceVO> invoices(SupplierPortalQueryDTO query) {
        if (!context(query).hasSupplierBinding()) {
            return empty(query);
        }
        PageResult<InvoiceVO> page = invoiceService.page(new InvoiceQueryDTO(query.tenantId(), query.userId(), query.username(), null, query.keyword(), query.status(), null, true), query.pageNum(), query.pageSize());
        return map(page, this::toPortalInvoice);
    }

    @Override
    public SupplierPortalProfileVO profile(SupplierPortalQueryDTO query) {
        if (!context(query).hasSupplierBinding()) {
            return null;
        }
        return supplierPortalMapper.selectProfile(query.tenantId(), query.userId(), query.username());
    }

    @Override
    public PageResult<SupplierPortalQualificationVO> qualifications(SupplierPortalQueryDTO query) {
        if (!context(query).hasSupplierBinding()) {
            return empty(query);
        }
        int pageNum = PageResult.normalizePageNum(query.pageNum());
        int pageSize = PageResult.normalizePageSize(query.pageSize());
        return PageResult.of(
            supplierPortalMapper.selectQualifications(query.tenantId(), query.userId(), query.username(), PageResult.offset(pageNum, pageSize), pageSize),
            supplierPortalMapper.countQualifications(query.tenantId(), query.userId(), query.username()),
            pageNum,
            pageSize
        );
    }

    private SupplierUserContext context(SupplierPortalQueryDTO query) {
        return dataScopeService.currentSupplierContext(query.tenantId(), query.userId(), query.username());
    }

    private long number(Map<String, Object> counts, String key) {
        Object value = counts == null ? null : counts.get(key);
        if (value instanceof Number number) {
            return number.longValue();
        }
        return 0;
    }

    private <T> PageResult<T> empty(SupplierPortalQueryDTO query) {
        return PageResult.of(List.of(), 0, query.pageNum(), query.pageSize());
    }

    private <S, T> PageResult<T> map(PageResult<S> page, Function<S, T> mapper) {
        return PageResult.of(page.list().stream().map(mapper).toList(), page.total(), page.pageNum(), page.pageSize());
    }

    private SupplierPortalInquiryVO toPortalInquiry(InquiryVO item) {
        return new SupplierPortalInquiryVO(item.tenantId(), item.inquiryId(), item.inquiryNo(), item.inquiryTitle(), item.inquiryStatus(), item.quoteDeadline(), item.currency(), item.lineCount(), item.supplierCount(), item.quotedSupplierCount(), item.poGenerationStatus());
    }

    private SupplierPortalQuotationVO toPortalQuotation(QuotationVO item) {
        return new SupplierPortalQuotationVO(item.tenantId(), item.quotationId(), item.quotationNo(), item.inquiryId(), item.inquiryNo(), item.supplierId(), item.supplierCode(), item.supplierName(), item.quotationStatus(), item.currency(), item.totalUntaxedAmount(), item.totalTaxAmount(), item.totalTaxIncludedAmount(), item.submitTime(), item.acceptedFlag());
    }

    private SupplierPortalOrderVO toPortalOrder(PurchaseOrderVO item) {
        return new SupplierPortalOrderVO(item.purchaseOrderId(), item.tenantId(), item.poNo(), item.supplierId(), item.supplierCode(), item.supplierName(), item.poStatus(), item.confirmStatus(), item.orderDate(), item.requiredDeliveryDate(), item.totalTaxIncludedAmount(), item.currency(), item.remark());
    }

    private SupplierPortalDeliveryNoticeVO toPortalDeliveryNotice(DeliveryNoticeVO item) {
        return new SupplierPortalDeliveryNoticeVO(item.deliveryNoticeId(), item.tenantId(), item.deliveryNoticeNo(), item.supplierId(), item.supplierCode(), item.supplierName(), item.purchaseOrderId(), item.purchaseOrderNo(), item.expectedArrivalDate(), item.contactName(), item.vehicleNo(), item.logisticsNo(), item.deliveryStatus(), item.integrationStatus(), item.totalCurrentDeliveryQty(), item.createTime(), item.remark());
    }

    private SupplierPortalFulfillmentResultVO toPortalFulfillmentResult(FulfillmentResultVO item) {
        return new SupplierPortalFulfillmentResultVO(item.fulfillmentResultId(), item.tenantId(), item.fulfillmentResultNo(), item.fulfillmentSource(), item.sourceSystem(), item.deliveryNoticeNo(), item.purchaseOrderNo(), item.supplierId(), item.supplierCode(), item.supplierName(), item.fulfillmentStatus(), item.totalDeliveredQty(), item.totalConfirmedQty(), item.totalExceptionQty(), item.fulfillmentTime(), item.remark());
    }

    private SupplierPortalReconciliationVO toPortalReconciliation(ReconciliationVO item) {
        return new SupplierPortalReconciliationVO(item.reconciliationId(), item.tenantId(), item.reconciliationNo(), item.supplierId(), item.supplierCode(), item.supplierName(), item.purchaseOrderNos(), item.deliveryNoticeNos(), item.reconciliationStatus(), item.invoiceStatus(), item.totalConfirmedQty(), item.totalTaxIncludedAmount(), item.currency(), item.supplierConfirmBy(), item.supplierConfirmTime(), item.createTime(), item.remark());
    }

    private SupplierPortalInvoiceVO toPortalInvoice(InvoiceVO item) {
        return new SupplierPortalInvoiceVO(item.invoiceId(), item.tenantId(), item.invoiceNo(), item.reconciliationId(), item.reconciliationNo(), item.supplierId(), item.supplierCode(), item.supplierName(), item.invoiceAmount(), item.invoiceDate(), item.invoiceStatus(), item.erpInvoiceNo(), item.sapAccountingDocumentNo(), item.registerBy(), item.registerTime(), item.createTime(), item.remark());
    }
}
