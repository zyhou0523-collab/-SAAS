package com.supplychain.saas.module.srm.service;

import com.supplychain.saas.module.srm.dto.DashboardQueryDTO;
import com.supplychain.saas.module.srm.vo.DashboardAlertVO;
import com.supplychain.saas.module.srm.vo.DashboardRecentDeliveryVO;
import com.supplychain.saas.module.srm.vo.DashboardRecentOrderVO;
import com.supplychain.saas.module.srm.vo.DashboardStatusVO;
import com.supplychain.saas.module.srm.vo.DashboardSummaryVO;
import java.util.List;

public interface SrmDashboardService {

    DashboardSummaryVO summary(DashboardQueryDTO query);

    List<DashboardStatusVO> orderStatus(DashboardQueryDTO query);

    List<DashboardStatusVO> deliveryStatus(DashboardQueryDTO query);

    List<DashboardRecentOrderVO> recentOrders(DashboardQueryDTO query);

    List<DashboardRecentDeliveryVO> recentDeliveries(DashboardQueryDTO query);

    List<DashboardAlertVO> alerts(DashboardQueryDTO query);
}
