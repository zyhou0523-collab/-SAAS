package com.supplychain.saas.platform.bootstrap.api;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/platform")
public class PlatformHealthController {

    @GetMapping("/health")
    public Map<String, Object> health() {
        return Map.of(
            "code", 0,
            "message", "ok",
            "status", "UP",
            "application", "supply-chain-saas-platform",
            "architecture", "modular-monolith",
            "time", Instant.now().toString(),
            "modules", List.of(
                module("platform-common", "Common foundation"),
                module("platform-auth", "Authentication"),
                module("platform-tenant", "Tenant management"),
                module("platform-permission", "Permission and RBAC"),
                module("platform-mdm", "Master data management"),
                module("platform-file", "File service"),
                module("platform-message", "Message service"),
                module("platform-integration", "Integration center"),
                module("platform-report", "Report and dashboard"),
                module("module-srm", "Supplier relationship management"),
                module("module-wms", "Warehouse management"),
                module("module-mes", "Manufacturing execution")
            )
        );
    }

    private Map<String, String> module(String code, String name) {
        return Map.of(
            "code", code,
            "name", name,
            "status", "reserved"
        );
    }
}
