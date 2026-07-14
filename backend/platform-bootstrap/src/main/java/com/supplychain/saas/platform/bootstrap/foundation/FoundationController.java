package com.supplychain.saas.platform.bootstrap.foundation;

import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/platform")
public class FoundationController {

    private final FoundationDemoDataStore dataStore;

    public FoundationController(FoundationDemoDataStore dataStore) {
        this.dataStore = dataStore;
    }

    @PostMapping("/auth/login")
    public FoundationDemoDataStore.LoginResponse login(
        @RequestBody FoundationDemoDataStore.LoginRequest request
    ) {
        return dataStore.login(request);
    }

    @GetMapping("/foundation/demo-logins")
    public List<FoundationDemoDataStore.DemoLogin> demoLogins() {
        return dataStore.demoLogins();
    }

    @GetMapping("/foundation/isolation-preview/{username}")
    public Map<String, Object> isolationPreview(@PathVariable String username) {
        return dataStore.isolationPreview(username);
    }

    @GetMapping("/tenants")
    public List<FoundationDemoDataStore.Tenant> tenants(
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String status
    ) {
        return dataStore.listTenants(keyword, status, context());
    }

    @PostMapping("/tenants")
    public FoundationDemoDataStore.Tenant createTenant(
        @RequestBody FoundationDemoDataStore.TenantUpsertRequest request
    ) {
        return dataStore.createTenant(request);
    }

    @GetMapping("/tenants/{tenantId}")
    public FoundationDemoDataStore.Tenant tenant(@PathVariable String tenantId) {
        return dataStore.getTenant(tenantId, context());
    }

    @PutMapping("/tenants/{tenantId}")
    public FoundationDemoDataStore.Tenant updateTenant(
        @PathVariable String tenantId,
        @RequestBody FoundationDemoDataStore.TenantUpsertRequest request
    ) {
        return dataStore.updateTenant(tenantId, request, context());
    }

    @PatchMapping("/tenants/{tenantId}/enable")
    public FoundationDemoDataStore.Tenant enableTenant(@PathVariable String tenantId) {
        return dataStore.changeTenantStatus(tenantId, "ENABLED", context());
    }

    @PatchMapping("/tenants/{tenantId}/disable")
    public FoundationDemoDataStore.Tenant disableTenant(@PathVariable String tenantId) {
        return dataStore.changeTenantStatus(tenantId, "DISABLED", context());
    }

    @GetMapping("/packages")
    public List<FoundationDemoDataStore.PackagePlan> packages() {
        return dataStore.packagePlans();
    }

    @GetMapping("/modules")
    public List<FoundationDemoDataStore.PlatformModule> moduleCatalog() {
        return dataStore.moduleCatalog();
    }

    @GetMapping("/modules/current-tenant")
    public List<FoundationDemoDataStore.TenantModuleGrant> currentTenantModules(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId
    ) {
        if (tenantId == null || tenantId.isBlank()) {
            return List.of();
        }
        return dataStore.tenantModules(tenantId, context());
    }

    @GetMapping("/tenants/{tenantId}/modules")
    public List<FoundationDemoDataStore.TenantModuleGrant> tenantModules(@PathVariable String tenantId) {
        return dataStore.tenantModules(tenantId, context());
    }

    @PutMapping("/tenants/{tenantId}/modules/{moduleCode}")
    public FoundationDemoDataStore.TenantModuleGrant changeTenantModule(
        @PathVariable String tenantId,
        @PathVariable String moduleCode,
        @RequestBody FoundationDemoDataStore.ModuleGrantRequest request
    ) {
        return dataStore.changeModuleGrant(tenantId, moduleCode, request, context());
    }

    @GetMapping("/users")
    public List<FoundationDemoDataStore.UserSession> users() {
        return dataStore.users(context());
    }

    @GetMapping("/organizations")
    public List<FoundationDemoDataStore.Organization> organizations() {
        return dataStore.organizations(context());
    }

    @GetMapping("/roles")
    public List<FoundationDemoDataStore.RoleDefinition> roles() {
        return dataStore.roles(context());
    }

    @GetMapping("/menus")
    public List<FoundationDemoDataStore.MenuDefinition> menus() {
        return dataStore.menus(context());
    }

    @GetMapping("/permissions/buttons")
    public List<FoundationDemoDataStore.ButtonPermission> buttons() {
        return dataStore.buttons(context());
    }

    @GetMapping("/permissions/data-scopes")
    public List<FoundationDemoDataStore.DataScopeDefinition> dataScopes() {
        return dataStore.dataScopes();
    }

    @GetMapping("/dict/types")
    public List<FoundationDemoDataStore.DictionaryType> dictionaryTypes() {
        return dataStore.dictionaryTypes(context());
    }

    @GetMapping("/dict/items")
    public List<FoundationDemoDataStore.DictionaryItem> dictionaryItems(
        @RequestParam(required = false) String dictType
    ) {
        return dataStore.dictionaryItems(dictType, context());
    }

    @GetMapping("/coding-rules")
    public List<FoundationDemoDataStore.CodingRule> codingRules() {
        return dataStore.codingRules(context());
    }

    @GetMapping("/files")
    public List<FoundationDemoDataStore.FileAsset> files() {
        return dataStore.files(context());
    }

    @GetMapping("/messages")
    public List<FoundationDemoDataStore.MessageRecord> messages() {
        return dataStore.messages(context());
    }

    @GetMapping("/logs/operations")
    public List<FoundationDemoDataStore.OperationLog> operationLogs() {
        return dataStore.operationLogs(context());
    }

    @GetMapping("/logs/integrations")
    public List<FoundationDemoDataStore.IntegrationLog> integrationLogs() {
        return dataStore.integrationLogs(context());
    }

    private TenantContext context() {
        return TenantContextHolder.getContext();
    }
}

