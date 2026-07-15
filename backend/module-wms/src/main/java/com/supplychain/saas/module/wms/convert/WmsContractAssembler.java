package com.supplychain.saas.module.wms.convert;

import com.supplychain.saas.module.wms.enums.WmsContractStatus;
import com.supplychain.saas.module.wms.vo.WmsContractItemVO;
import java.util.List;

public final class WmsContractAssembler {

    private WmsContractAssembler() {
    }

    public static WmsContractItemVO resource(
        String resource,
        String resourceName,
        String apiPrefix,
        List<String> actions,
        String tenantId
    ) {
        return new WmsContractItemVO(
            resource,
            resourceName,
            apiPrefix,
            actions,
            tenantId,
            WmsContractStatus.RESERVED.name(),
            "Stage 6.2 contract placeholder; business persistence is not enabled yet."
        );
    }
}
