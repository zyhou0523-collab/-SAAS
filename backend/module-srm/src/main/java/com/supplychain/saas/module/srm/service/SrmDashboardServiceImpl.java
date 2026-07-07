package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.DashboardQueryDTO;
import com.supplychain.saas.module.srm.mapper.SrmDashboardMapper;
import com.supplychain.saas.module.srm.vo.DashboardAlertVO;
import com.supplychain.saas.module.srm.vo.DashboardRecentDeliveryVO;
import com.supplychain.saas.module.srm.vo.DashboardRecentOrderVO;
import com.supplychain.saas.module.srm.vo.DashboardStatusVO;
import com.supplychain.saas.module.srm.vo.DashboardSummaryVO;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class SrmDashboardServiceImpl implements SrmDashboardService {

    private final SrmDashboardMapper dashboardMapper;

    public SrmDashboardServiceImpl(SrmDashboardMapper dashboardMapper) {
        this.dashboardMapper = dashboardMapper;
    }

    @Override
    public DashboardSummaryVO summary(DashboardQueryDTO query) {
        DashboardSummaryVO summary = dashboardMapper.selectSummary(query);
        return summary == null ? emptySummary(query.tenantId()) : summary;
    }

    @Override
    public List<DashboardStatusVO> orderStatus(DashboardQueryDTO query) {
        return dashboardMapper.selectStatusMetrics(query, "ORDER_STATUS");
    }

    @Override
    public List<DashboardStatusVO> deliveryStatus(DashboardQueryDTO query) {
        return dashboardMapper.selectStatusMetrics(query, "DELIVERY_STATUS");
    }

    @Override
    public List<DashboardRecentOrderVO> recentOrders(DashboardQueryDTO query) {
        return dashboardMapper.selectRecentOrders(query);
    }

    @Override
    public List<DashboardRecentDeliveryVO> recentDeliveries(DashboardQueryDTO query) {
        return dashboardMapper.selectRecentDeliveries(query);
    }

    @Override
    public List<DashboardAlertVO> alerts(DashboardQueryDTO query) {
        return dashboardMapper.selectAlerts(query);
    }

    private DashboardSummaryVO emptySummary(String tenantId) {
        return new DashboardSummaryVO(tenantId, 0, 0, 0, 0, 0, 0, 0, BigDecimal.ZERO);
    }
}
