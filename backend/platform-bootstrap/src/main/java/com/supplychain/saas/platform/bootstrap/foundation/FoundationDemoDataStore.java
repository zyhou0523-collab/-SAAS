package com.supplychain.saas.platform.bootstrap.foundation;

import java.time.Instant;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Collectors;
import org.springframework.stereotype.Component;

@Component
public class FoundationDemoDataStore {

    private static final String PLATFORM_TENANT_ID = "PLATFORM";

    private final AtomicInteger tenantSequence = new AtomicInteger(10002);
    private final Map<String, Tenant> tenants = new ConcurrentHashMap<>();
    private final Map<String, PackagePlan> packagePlans = new ConcurrentHashMap<>();
    private final Map<String, PlatformModule> moduleCatalog = new LinkedHashMap<>();
    private final Map<String, List<TenantModuleGrant>> tenantModules = new ConcurrentHashMap<>();
    private final Map<String, DemoAccount> accounts = new ConcurrentHashMap<>();
    private final Map<String, UserAccount> users = new ConcurrentHashMap<>();
    private final List<Organization> organizations = new ArrayList<>();
    private final List<RoleDefinition> roles = new ArrayList<>();
    private final List<MenuDefinition> menus = new ArrayList<>();
    private final List<ButtonPermission> buttons = new ArrayList<>();
    private final List<DictionaryType> dictionaryTypes = new ArrayList<>();
    private final List<DictionaryItem> dictionaryItems = new ArrayList<>();
    private final List<CodingRule> codingRules = new ArrayList<>();
    private final List<FileAsset> files = new ArrayList<>();
    private final List<MessageRecord> messages = new ArrayList<>();
    private final List<OperationLog> operationLogs = new ArrayList<>();
    private final List<IntegrationLog> integrationLogs = new ArrayList<>();
    private final PlatformTokenService tokenService;

    public FoundationDemoDataStore(PlatformTokenService tokenService) {
        this.tokenService = tokenService;
        seedModules();
        seedPackages();
        seedTenants();
        seedPermissions();
        seedUsers();
        seedDictionaries();
        seedCodingRules();
        seedFilesAndMessages();
        seedLogs();
    }

    public LoginResponse login(LoginRequest request) {
        DemoAccount account = accounts.get(request.username());
        if (account == null || !account.password().equals(request.password())) {
            throw new IllegalArgumentException("Invalid username or password");
        }

        UserAccount user = users.get(account.userId());
        Tenant tenant = user.tenantId() == null ? null : tenants.get(user.tenantId());
        PackagePlan packagePlan = tenant == null ? null : packagePlans.get(tenant.packageId());
        List<PlatformModule> grantedModules = grantedModules(user.tenantId(), user.platformSuperAdmin());
        List<MenuDefinition> grantedMenus = visibleMenus(user);
        List<String> grantedPermissions = permissionsFor(user);

        return new LoginResponse(
            tokenService.issueToken(contextFrom(user)),
            toUserSession(user),
            tenant,
            packagePlan,
            grantedModules,
            grantedMenus,
            grantedPermissions
        );
    }

    public List<DemoLogin> demoLogins() {
        return accounts.values().stream()
            .sorted(Comparator.comparing(DemoAccount::sortOrder))
            .map(account -> {
                UserAccount user = users.get(account.userId());
                return new DemoLogin(
                    account.username(),
                    account.password(),
                    user.displayName(),
                    user.tenantCode(),
                    user.roleCodes(),
                    user.userType()
                );
            })
            .toList();
    }

    public List<Tenant> listTenants(String keyword, String status, TenantContext context) {
        return tenants.values().stream()
            .filter(tenant -> canAccessTenant(tenant.tenantId(), context))
            .filter(tenant -> keyword == null || keyword.isBlank()
                || tenant.tenantCode().contains(keyword)
                || tenant.tenantName().contains(keyword)
                || tenant.contactName().contains(keyword))
            .filter(tenant -> status == null || status.isBlank() || tenant.status().equalsIgnoreCase(status))
            .sorted(Comparator.comparing(Tenant::tenantCode))
            .toList();
    }

    public Tenant getTenant(String tenantId, TenantContext context) {
        ensureTenantAccess(tenantId, context);
        Tenant tenant = tenants.get(tenantId);
        if (tenant == null) {
            throw new IllegalArgumentException("Tenant not found: " + tenantId);
        }
        return tenant;
    }

    public Tenant createTenant(TenantUpsertRequest request) {
        String tenantId = "T" + tenantSequence.incrementAndGet();
        Instant now = Instant.now();
        Tenant tenant = new Tenant(
            tenantId,
            request.tenantCode(),
            request.tenantName(),
            request.contactName(),
            request.contactPhone(),
            request.status() == null ? "ENABLED" : request.status(),
            request.packageId(),
            request.expireTime(),
            request.remark(),
            now,
            now
        );
        tenants.put(tenantId, tenant);
        tenantModules.put(tenantId, defaultModulesForPackage(request.packageId(), tenantId, request.expireTime()));
        return tenant;
    }

    public Tenant updateTenant(String tenantId, TenantUpsertRequest request, TenantContext context) {
        ensureTenantAccess(tenantId, context);
        Tenant old = getTenant(tenantId, context);
        Tenant updated = new Tenant(
            old.tenantId(),
            request.tenantCode() == null ? old.tenantCode() : request.tenantCode(),
            request.tenantName() == null ? old.tenantName() : request.tenantName(),
            request.contactName() == null ? old.contactName() : request.contactName(),
            request.contactPhone() == null ? old.contactPhone() : request.contactPhone(),
            request.status() == null ? old.status() : request.status(),
            request.packageId() == null ? old.packageId() : request.packageId(),
            request.expireTime() == null ? old.expireTime() : request.expireTime(),
            request.remark() == null ? old.remark() : request.remark(),
            old.createTime(),
            Instant.now()
        );
        tenants.put(tenantId, updated);
        return updated;
    }

    public Tenant changeTenantStatus(String tenantId, String status, TenantContext context) {
        ensureTenantAccess(tenantId, context);
        Tenant old = getTenant(tenantId, context);
        Tenant updated = new Tenant(
            old.tenantId(),
            old.tenantCode(),
            old.tenantName(),
            old.contactName(),
            old.contactPhone(),
            status,
            old.packageId(),
            old.expireTime(),
            old.remark(),
            old.createTime(),
            Instant.now()
        );
        tenants.put(tenantId, updated);
        operationLogs.add(new OperationLog(
            "OP-" + Instant.now().toEpochMilli(),
            old.tenantId(),
            context.username(),
            "TENANT_STATUS_CHANGE",
            "租户状态调整为 " + status,
            Instant.now()
        ));
        return updated;
    }

    public List<PackagePlan> packagePlans() {
        return packagePlans.values().stream()
            .sorted(Comparator.comparing(PackagePlan::sortOrder))
            .toList();
    }

    public List<PlatformModule> moduleCatalog() {
        return new ArrayList<>(moduleCatalog.values());
    }

    public List<TenantModuleGrant> tenantModules(String tenantId, TenantContext context) {
        ensureTenantAccess(tenantId, context);
        return tenantModules.getOrDefault(tenantId, List.of());
    }

    public TenantModuleGrant changeModuleGrant(
        String tenantId,
        String moduleCode,
        ModuleGrantRequest request,
        TenantContext context
    ) {
        ensureTenantAccess(tenantId, context);
        List<TenantModuleGrant> grants = new ArrayList<>(tenantModules.getOrDefault(tenantId, List.of()));
        TenantModuleGrant updated = new TenantModuleGrant(
            tenantId,
            moduleCode,
            moduleCatalog.get(moduleCode).moduleName(),
            request.enabled(),
            request.expireTime(),
            request.remark()
        );
        grants.removeIf(grant -> grant.moduleCode().equals(moduleCode));
        grants.add(updated);
        tenantModules.put(tenantId, grants.stream()
            .sorted(Comparator.comparing(TenantModuleGrant::moduleCode))
            .toList());
        return updated;
    }

    public List<UserSession> users(TenantContext context) {
        return users.values().stream()
            .filter(user -> canAccessTenant(user.tenantId(), context))
            .filter(user -> !user.platformSuperAdmin() || context.platformSuperAdmin())
            .sorted(Comparator.comparing(UserAccount::username))
            .map(this::toUserSession)
            .toList();
    }

    public List<Organization> organizations(TenantContext context) {
        return organizations.stream()
            .filter(org -> canAccessTenant(org.tenantId(), context))
            .toList();
    }

    public List<RoleDefinition> roles(TenantContext context) {
        return roles.stream()
            .filter(role -> role.tenantId() == null && context.platformSuperAdmin()
                || canAccessTenant(role.tenantId(), context))
            .toList();
    }

    public List<MenuDefinition> menus(TenantContext context) {
        if (context.platformSuperAdmin()) {
            return menus;
        }
        UserAccount user = findContextUser(context);
        return user == null ? List.of() : visibleMenus(user);
    }

    public List<ButtonPermission> buttons(TenantContext context) {
        UserAccount user = findContextUser(context);
        if (context.platformSuperAdmin()) {
            return buttons;
        }
        List<String> userPermissions = user == null ? List.of() : permissionsFor(user);
        Set<String> permissions = new LinkedHashSet<>(userPermissions);
        return buttons.stream()
            .filter(button -> hasPermission(permissions, button.permissionCode()))
            .toList();
    }

    public List<DataScopeDefinition> dataScopes() {
        return List.of(
            new DataScopeDefinition("ALL", "全部数据", "平台超级管理员可跨租户管理。"),
            new DataScopeDefinition("TENANT", "本租户数据", "租户管理员默认数据范围。"),
            new DataScopeDefinition("ORG_AND_CHILD", "本组织及下级", "部门主管或仓库主管适用。"),
            new DataScopeDefinition("SELF", "本人数据", "普通业务用户和供应商用户适用。")
        );
    }

    public List<DictionaryType> dictionaryTypes(TenantContext context) {
        return dictionaryTypes.stream()
            .filter(type -> type.tenantId() == null || canAccessTenant(type.tenantId(), context))
            .toList();
    }

    public List<DictionaryItem> dictionaryItems(String dictType, TenantContext context) {
        return dictionaryItems.stream()
            .filter(item -> item.tenantId() == null || canAccessTenant(item.tenantId(), context))
            .filter(item -> dictType == null || dictType.isBlank() || item.dictType().equals(dictType))
            .toList();
    }

    public List<CodingRule> codingRules(TenantContext context) {
        return codingRules.stream()
            .filter(rule -> canAccessTenant(rule.tenantId(), context))
            .toList();
    }

    public List<FileAsset> files(TenantContext context) {
        return files.stream()
            .filter(file -> canAccessTenant(file.tenantId(), context))
            .toList();
    }

    public List<MessageRecord> messages(TenantContext context) {
        return messages.stream()
            .filter(message -> canAccessTenant(message.tenantId(), context))
            .filter(message -> context.platformSuperAdmin()
                || context.userId() == null
                || message.receiverUserId().equals(context.userId())
                || message.receiverUserId().equals("*"))
            .toList();
    }

    public List<OperationLog> operationLogs(TenantContext context) {
        return operationLogs.stream()
            .filter(log -> canAccessTenant(log.tenantId(), context))
            .toList();
    }

    public List<IntegrationLog> integrationLogs(TenantContext context) {
        return integrationLogs.stream()
            .filter(log -> canAccessTenant(log.tenantId(), context))
            .toList();
    }

    public Map<String, Object> isolationPreview(String username) {
        DemoAccount account = accounts.get(username);
        if (account == null) {
            throw new IllegalArgumentException("Unknown user: " + username);
        }
        UserAccount user = users.get(account.userId());
        TenantContext context = contextFrom(user);
        return Map.of(
            "user", toUserSession(user),
            "visibleTenants", listTenants(null, null, context),
            "visibleMenus", visibleMenus(user),
            "visibleUsers", users(context),
            "visibleFiles", files(context),
            "authorizedModules", grantedModules(user.tenantId(), user.platformSuperAdmin())
        );
    }

    private void seedModules() {
        addModule("SRM", "供应商协同 SRM", "BUSINESS", "供应商准入、采购协同、交付协同、绩效。");
        addModule("WMS", "仓储管理 WMS", "BUSINESS", "入库、出库、库存、盘点、库内作业。");
        addModule("MES", "生产管理 MES", "BUSINESS", "工单、工序、报工、生产异常。");
        addModule("QMS", "质量管理 QMS", "BUSINESS", "来料检、过程检、成品检、不合格处理。");
        addModule("EAM", "设备资产 EAM", "BUSINESS", "设备台账、点检、保养、维修。");
        addModule("REPORT", "数据看板", "PLATFORM", "指标、报表、经营看板。");
        addModule("AI", "AI 助手", "PLATFORM", "知识库问答、异常解释、操作辅助。");
    }

    private void seedPackages() {
        packagePlans.put("BASIC", new PackagePlan("BASIC", "基础版", List.of("SRM", "REPORT"), 30, 100, 2, 365, 1));
        packagePlans.put("PRO", new PackagePlan("PRO", "专业版", List.of("SRM", "WMS", "MES", "REPORT"), 100, 500, 5, 365, 2));
        packagePlans.put("FLAGSHIP", new PackagePlan("FLAGSHIP", "旗舰版", List.of("SRM", "WMS", "MES", "QMS", "EAM", "REPORT", "AI"), 300, 2000, 20, 365, 3));
        packagePlans.put("ENTERPRISE", new PackagePlan("ENTERPRISE", "企业专属版", List.of("SRM", "WMS", "MES", "QMS", "EAM", "REPORT", "AI"), 9999, 99999, 999, 1095, 4));
    }

    private void seedTenants() {
        tenants.put("T10001", new Tenant(
            "T10001",
            "ALPHA",
            "华东制造测试租户",
            "张经理",
            "13800001001",
            "ENABLED",
            "PRO",
            LocalDate.now().plusYears(1),
            "开通 SRM、WMS、数据看板；MES 暂未启用。",
            Instant.now(),
            Instant.now()
        ));
        tenants.put("T10002", new Tenant(
            "T10002",
            "BETA",
            "华南装备测试租户",
            "李经理",
            "13800001002",
            "ENABLED",
            "FLAGSHIP",
            LocalDate.now().plusYears(1),
            "开通 SRM、MES、QMS、数据看板、AI 助手；WMS 暂未启用。",
            Instant.now(),
            Instant.now()
        ));
        tenantModules.put("T10001", List.of(
            grant("T10001", "SRM", true),
            grant("T10001", "WMS", true),
            grant("T10001", "MES", false),
            grant("T10001", "QMS", false),
            grant("T10001", "EAM", false),
            grant("T10001", "REPORT", true),
            grant("T10001", "AI", false)
        ));
        tenantModules.put("T10002", List.of(
            grant("T10002", "SRM", true),
            grant("T10002", "WMS", false),
            grant("T10002", "MES", true),
            grant("T10002", "QMS", true),
            grant("T10002", "EAM", false),
            grant("T10002", "REPORT", true),
            grant("T10002", "AI", true)
        ));
    }

    private void seedPermissions() {
        menus.add(new MenuDefinition("dashboard", "平台首页", "/dashboard", "PLATFORM", List.of("SUPER_ADMIN", "TENANT_ADMIN", "BUYER", "WAREHOUSE", "SUPPLIER"), List.of()));
        menus.add(new MenuDefinition("tenant", "租户管理", "/tenant/list", "PLATFORM", List.of("SUPER_ADMIN"), List.of("tenant:view", "tenant:create", "tenant:update", "tenant:enable", "tenant:disable")));
        menus.add(new MenuDefinition("package", "套餐与授权", "/tenant/packages", "PLATFORM", List.of("SUPER_ADMIN"), List.of("package:view", "module:grant")));
        menus.add(new MenuDefinition("mdm", "主数据中心", "/mdm/materials", "MDM", List.of("TENANT_ADMIN", "BUYER", "WAREHOUSE"), List.of("mdm:view")));
        menus.add(new MenuDefinition("srm", "供应商协同 SRM", "/srm/portal", "SRM", List.of("TENANT_ADMIN", "BUYER", "SUPPLIER"), List.of("srm:view")));
        menus.add(new MenuDefinition("wms", "仓储管理 WMS", "/wms/workbench", "WMS", List.of("TENANT_ADMIN", "WAREHOUSE"), List.of("wms:view")));
        menus.add(new MenuDefinition("mes", "生产管理 MES", "/mes/work-orders", "MES", List.of("TENANT_ADMIN"), List.of("mes:view")));
        menus.add(new MenuDefinition("qms", "质量管理 QMS", "/qms/inspection", "QMS", List.of("TENANT_ADMIN"), List.of("qms:view")));
        menus.add(new MenuDefinition("eam", "设备资产 EAM", "/eam/assets", "EAM", List.of("TENANT_ADMIN"), List.of("eam:view")));
        menus.add(new MenuDefinition("integration", "集成中心", "/integration/connectors", "PLATFORM", List.of("SUPER_ADMIN", "TENANT_ADMIN"), List.of("integration:view")));
        menus.add(new MenuDefinition("report", "数据看板", "/report/business", "REPORT", List.of("SUPER_ADMIN", "TENANT_ADMIN", "BUYER", "WAREHOUSE"), List.of("report:view")));
        menus.add(new MenuDefinition("ai", "AI 助手", "/ai/assistant", "AI", List.of("TENANT_ADMIN", "BUYER", "WAREHOUSE"), List.of("ai:view")));
        menus.add(new MenuDefinition("settings", "系统设置", "/settings/users", "PLATFORM", List.of("SUPER_ADMIN", "TENANT_ADMIN"), List.of("user:view", "role:view", "menu:view")));
        menus.add(new MenuDefinition("dict", "字典与编码", "/settings/dictionaries", "PLATFORM", List.of("SUPER_ADMIN", "TENANT_ADMIN"), List.of("dict:view", "coding:view")));
        menus.add(new MenuDefinition("file", "文件中心", "/settings/files", "PLATFORM", List.of("SUPER_ADMIN", "TENANT_ADMIN", "BUYER", "WAREHOUSE", "SUPPLIER"), List.of("file:view")));
        menus.add(new MenuDefinition("message", "消息中心", "/settings/messages", "PLATFORM", List.of("SUPER_ADMIN", "TENANT_ADMIN", "BUYER", "WAREHOUSE", "SUPPLIER"), List.of("message:view")));
        menus.add(new MenuDefinition("logs", "日志中心", "/settings/logs", "PLATFORM", List.of("SUPER_ADMIN", "TENANT_ADMIN"), List.of("log:view")));

        buttons.add(new ButtonPermission("tenant:create", "新增租户", "tenant", List.of("SUPER_ADMIN")));
        buttons.add(new ButtonPermission("tenant:update", "编辑租户", "tenant", List.of("SUPER_ADMIN")));
        buttons.add(new ButtonPermission("tenant:enable", "启用租户", "tenant", List.of("SUPER_ADMIN")));
        buttons.add(new ButtonPermission("tenant:disable", "停用租户", "tenant", List.of("SUPER_ADMIN")));
        buttons.add(new ButtonPermission("module:grant", "模块授权", "package", List.of("SUPER_ADMIN")));
        buttons.add(new ButtonPermission("user:create", "新增用户", "settings", List.of("SUPER_ADMIN", "TENANT_ADMIN")));
        buttons.add(new ButtonPermission("role:assign", "分配角色", "settings", List.of("SUPER_ADMIN", "TENANT_ADMIN")));
        buttons.add(new ButtonPermission("dict:update", "维护字典", "dict", List.of("SUPER_ADMIN", "TENANT_ADMIN")));
        buttons.add(new ButtonPermission("coding:update", "维护编码规则", "dict", List.of("SUPER_ADMIN", "TENANT_ADMIN")));
    }

    private void seedUsers() {
        roles.add(new RoleDefinition("R-PLATFORM-SUPER", null, "SUPER_ADMIN", "平台超级管理员", "ALL", List.of("*")));

        seedTenantSecurity("T10001", "ALPHA", "华东制造");
        seedTenantSecurity("T10002", "BETA", "华南装备");

        addUser("U-ROOT", null, null, "superadmin", "平台超级管理员", "PLATFORM_ADMIN", null, List.of("SUPER_ADMIN"), "ALL", 1, "admin123");
        addUser("U-A-ADMIN", "T10001", "ALPHA", "alpha_admin", "Alpha 租户管理员", "TENANT_ADMIN", "ORG-A-HQ", List.of("TENANT_ADMIN"), "TENANT", 2, "admin123");
        addUser("U-A-BUYER", "T10001", "ALPHA", "alpha_buyer", "Alpha 采购员", "BUSINESS_USER", "ORG-A-PURCHASE", List.of("BUYER"), "ORG_AND_CHILD", 3, "admin123");
        addUser("U-A-WH", "T10001", "ALPHA", "alpha_warehouse", "Alpha 仓管员", "BUSINESS_USER", "ORG-A-WAREHOUSE", List.of("WAREHOUSE"), "ORG_AND_CHILD", 4, "admin123");
        addUser("U-A-SUP", "T10001", "ALPHA", "alpha_supplier", "Alpha 供应商用户", "SUPPLIER_USER", "ORG-A-SUPPLIER", List.of("SUPPLIER"), "SELF", 5, "admin123");
        addUser("U-A-SUP-QA", "T10001", "ALPHA", "alpha_supplier_qc", "Alpha 供应商质检用户", "SUPPLIER_USER", "ORG-A-SUPPLIER", List.of("SUPPLIER"), "SELF", 6, "admin123");
        addUser("U-B-ADMIN", "T10002", "BETA", "beta_admin", "Beta 租户管理员", "TENANT_ADMIN", "ORG-B-HQ", List.of("TENANT_ADMIN"), "TENANT", 7, "admin123");
        addUser("U-B-BUYER", "T10002", "BETA", "beta_buyer", "Beta 采购员", "BUSINESS_USER", "ORG-B-PURCHASE", List.of("BUYER"), "ORG_AND_CHILD", 8, "admin123");
        addUser("U-B-WH", "T10002", "BETA", "beta_warehouse", "Beta 仓管员", "BUSINESS_USER", "ORG-B-WAREHOUSE", List.of("WAREHOUSE"), "ORG_AND_CHILD", 9, "admin123");
        addUser("U-B-SUP", "T10002", "BETA", "beta_supplier", "Beta 供应商用户", "SUPPLIER_USER", "ORG-B-SUPPLIER", List.of("SUPPLIER"), "SELF", 10, "admin123");
        addUser("U-B-SUP-QA", "T10002", "BETA", "beta_supplier_qc", "Beta 供应商质检用户", "SUPPLIER_USER", "ORG-B-SUPPLIER", List.of("SUPPLIER"), "SELF", 11, "admin123");
    }

    private void seedTenantSecurity(String tenantId, String tenantCode, String tenantLabel) {
        organizations.add(new Organization("ORG-" + tenantCode + "-HQ", tenantId, tenantLabel + "总部", null, "ENABLED"));
        organizations.add(new Organization("ORG-" + tenantCode + "-PURCHASE", tenantId, "采购部", "ORG-" + tenantCode + "-HQ", "ENABLED"));
        organizations.add(new Organization("ORG-" + tenantCode + "-WAREHOUSE", tenantId, "仓储部", "ORG-" + tenantCode + "-HQ", "ENABLED"));
        organizations.add(new Organization("ORG-" + tenantCode + "-SUPPLIER", tenantId, "外部供应商组织", null, "ENABLED"));

        roles.add(new RoleDefinition("R-" + tenantCode + "-ADMIN", tenantId, "TENANT_ADMIN", "租户管理员", "TENANT", List.of("user:*", "role:*", "menu:view", "dict:*", "coding:*", "file:*", "message:*", "log:view", "integration:view", "mdm:*", "srm:*", "wms:*", "mes:*", "qms:*", "report:*", "ai:*")));
        roles.add(new RoleDefinition("R-" + tenantCode + "-BUYER", tenantId, "BUYER", "采购员", "ORG_AND_CHILD", List.of("mdm:view", "srm:view", "srm:create", "file:view", "message:view", "report:view", "ai:view")));
        roles.add(new RoleDefinition("R-" + tenantCode + "-WAREHOUSE", tenantId, "WAREHOUSE", "仓管员", "ORG_AND_CHILD", List.of("mdm:view", "wms:view", "wms:create", "file:view", "message:view", "report:view", "ai:view")));
        roles.add(new RoleDefinition("R-" + tenantCode + "-SUPPLIER", tenantId, "SUPPLIER", "供应商用户", "SELF", List.of("srm:view", "file:view", "message:view")));
    }

    private void seedDictionaries() {
        addDictType(null, "sys_status", "启停状态");
        addDictItem(null, "sys_status", "ENABLED", "启用", 1);
        addDictItem(null, "sys_status", "DISABLED", "停用", 2);
        for (String tenantId : tenants.keySet()) {
            addDictType(tenantId, "order_status", "订单状态");
            addDictItem(tenantId, "order_status", "DRAFT", "草稿", 1);
            addDictItem(tenantId, "order_status", "CONFIRMED", "已确认", 2);
            addDictItem(tenantId, "order_status", "CLOSED", "已关闭", 3);
            addDictType(tenantId, "approval_status", "审批状态");
            addDictItem(tenantId, "approval_status", "PENDING", "待审批", 1);
            addDictItem(tenantId, "approval_status", "APPROVED", "已通过", 2);
            addDictItem(tenantId, "approval_status", "REJECTED", "已驳回", 3);
            addDictType(tenantId, "document_type", "单据类型");
            addDictItem(tenantId, "document_type", "PO", "采购订单", 1);
            addDictItem(tenantId, "document_type", "ASN", "送货单", 2);
            addDictItem(tenantId, "document_type", "INBOUND", "入库单", 3);
            addDictItem(tenantId, "document_type", "OUTBOUND", "出库单", 4);
        }
    }

    private void seedCodingRules() {
        for (String tenantId : tenants.keySet()) {
            String prefix = "T10001".equals(tenantId) ? "A" : "B";
            codingRules.add(new CodingRule("CR-" + tenantId + "-PO", tenantId, "采购订单号", "PO-" + prefix, "yyyyMMdd", 5, 1, "ENABLED"));
            codingRules.add(new CodingRule("CR-" + tenantId + "-ASN", tenantId, "送货单号", "ASN-" + prefix, "yyyyMMdd", 5, 1, "ENABLED"));
            codingRules.add(new CodingRule("CR-" + tenantId + "-IN", tenantId, "入库单号", "IN-" + prefix, "yyyyMMdd", 5, 1, "ENABLED"));
            codingRules.add(new CodingRule("CR-" + tenantId + "-OUT", tenantId, "出库单号", "OUT-" + prefix, "yyyyMMdd", 5, 1, "ENABLED"));
            codingRules.add(new CodingRule("CR-" + tenantId + "-SETTLE", tenantId, "对账单号", "SET-" + prefix, "yyyyMM", 4, 1, "ENABLED"));
        }
    }

    private void seedFilesAndMessages() {
        files.add(new FileAsset("F-A-001", "T10001", "年度采购框架合同.pdf", "CONTRACT", "application/pdf", 238000L, "U-A-BUYER", Instant.now()));
        files.add(new FileAsset("F-A-002", "T10001", "送货单导入模板.xlsx", "IMPORT_TEMPLATE", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", 42000L, "U-A-WH", Instant.now()));
        files.add(new FileAsset("F-B-001", "T10002", "设备委外报价单.pdf", "QUOTATION", "application/pdf", 99000L, "U-B-BUYER", Instant.now()));
        files.add(new FileAsset("F-B-002", "T10002", "生产异常附件.png", "ATTACHMENT", "image/png", 512000L, "U-B-ADMIN", Instant.now()));

        messages.add(new MessageRecord("M-A-001", "T10001", "U-A-ADMIN", "待办", "供应商准入待审批 2 条", "TODO", "UNREAD", Instant.now()));
        messages.add(new MessageRecord("M-A-002", "T10001", "U-A-WH", "预警", "库龄超过 90 天库存 3 条", "WARNING", "UNREAD", Instant.now()));
        messages.add(new MessageRecord("M-B-001", "T10002", "U-B-ADMIN", "通知", "MES 工单延期预警 1 条", "NOTICE", "UNREAD", Instant.now()));
        messages.add(new MessageRecord("M-B-002", "T10002", "U-B-SUP", "待办", "报价单待提交 1 条", "TODO", "READ", Instant.now()));
    }

    private void seedLogs() {
        operationLogs.add(new OperationLog("OP-001", "T10001", "alpha_admin", "TENANT_LOGIN", "租户管理员登录", Instant.now()));
        operationLogs.add(new OperationLog("OP-002", "T10001", "alpha_buyer", "SRM_ORDER_CREATE", "创建采购协同草稿", Instant.now()));
        operationLogs.add(new OperationLog("OP-003", "T10002", "beta_admin", "MODULE_GRANT_VIEW", "查看模块授权", Instant.now()));
        operationLogs.add(new OperationLog("OP-004", "T10002", "beta_buyer", "FILE_UPLOAD", "上传报价单附件", Instant.now()));

        integrationLogs.add(new IntegrationLog("IF-001", "T10001", "ERP", "/api/erp/purchase-orders", "SUCCESS", "同步采购订单 12 条", Instant.now()));
        integrationLogs.add(new IntegrationLog("IF-002", "T10001", "SAP", "/sap/materials", "PENDING", "物料主数据增量任务等待执行", Instant.now()));
        integrationLogs.add(new IntegrationLog("IF-003", "T10002", "MES_GATEWAY", "/gateway/work-orders", "SUCCESS", "同步工单 5 条", Instant.now()));
        integrationLogs.add(new IntegrationLog("IF-004", "T10002", "OA", "/oa/approvals", "FAILED", "审批状态回写失败，待重试", Instant.now()));
    }

    private void addModule(String moduleCode, String moduleName, String moduleType, String description) {
        moduleCatalog.put(moduleCode, new PlatformModule(moduleCode, moduleName, moduleType, description));
    }

    private TenantModuleGrant grant(String tenantId, String moduleCode, boolean enabled) {
        PlatformModule module = moduleCatalog.get(moduleCode);
        return new TenantModuleGrant(tenantId, moduleCode, module.moduleName(), enabled, LocalDate.now().plusYears(1), null);
    }

    private List<TenantModuleGrant> defaultModulesForPackage(String packageId, String tenantId, LocalDate expireTime) {
        PackagePlan plan = packagePlans.get(packageId);
        if (plan == null) {
            return List.of();
        }
        return moduleCatalog.values().stream()
            .map(module -> new TenantModuleGrant(
                tenantId,
                module.moduleCode(),
                module.moduleName(),
                plan.moduleCodes().contains(module.moduleCode()),
                expireTime,
                "按套餐初始化"
            ))
            .toList();
    }

    private void addUser(
        String userId,
        String tenantId,
        String tenantCode,
        String username,
        String displayName,
        String userType,
        String orgId,
        List<String> roleCodes,
        String dataScope,
        int sortOrder,
        String password
    ) {
        UserAccount user = new UserAccount(
            userId,
            tenantId,
            tenantCode,
            username,
            displayName,
            userType,
            orgId,
            "ENABLED",
            roleCodes,
            dataScope,
            roleCodes.contains("SUPER_ADMIN")
        );
        users.put(userId, user);
        accounts.put(username, new DemoAccount(username, password, userId, sortOrder));
    }

    private void addDictType(String tenantId, String dictType, String dictName) {
        dictionaryTypes.add(new DictionaryType((tenantId == null ? "GLOBAL" : tenantId) + "-" + dictType, tenantId, dictType, dictName, "ENABLED"));
    }

    private void addDictItem(String tenantId, String dictType, String itemValue, String itemLabel, int sortOrder) {
        dictionaryItems.add(new DictionaryItem((tenantId == null ? "GLOBAL" : tenantId) + "-" + dictType + "-" + itemValue, tenantId, dictType, itemValue, itemLabel, sortOrder, "ENABLED"));
    }

    private List<PlatformModule> grantedModules(String tenantId, boolean platformSuperAdmin) {
        if (platformSuperAdmin) {
            return new ArrayList<>(moduleCatalog.values());
        }
        return tenantModules.getOrDefault(tenantId, List.of()).stream()
            .filter(TenantModuleGrant::enabled)
            .map(grant -> moduleCatalog.get(grant.moduleCode()))
            .toList();
    }

    private List<MenuDefinition> visibleMenus(UserAccount user) {
        Set<String> moduleCodes = grantedModules(user.tenantId(), user.platformSuperAdmin()).stream()
            .map(PlatformModule::moduleCode)
            .collect(Collectors.toCollection(LinkedHashSet::new));
        moduleCodes.add("PLATFORM");
        moduleCodes.add("MDM");

        return menus.stream()
            .filter(menu -> moduleCodes.contains(menu.moduleCode()))
            .filter(menu -> hasAnyRole(user, menu.roleCodes()))
            .toList();
    }

    private boolean hasAnyRole(UserAccount user, List<String> roleCodes) {
        if (user.platformSuperAdmin()) {
            return true;
        }
        return user.roleCodes().stream().anyMatch(roleCodes::contains);
    }

    private List<String> permissionsFor(UserAccount user) {
        if (user.platformSuperAdmin()) {
            return List.of("*");
        }
        Set<String> permissions = new LinkedHashSet<>();
        roles.stream()
            .filter(role -> user.tenantId().equals(role.tenantId()))
            .filter(role -> user.roleCodes().contains(role.roleCode()))
            .forEach(role -> permissions.addAll(role.permissions()));
        return new ArrayList<>(permissions);
    }

    private boolean hasPermission(Set<String> permissions, String permissionCode) {
        if (permissions.contains("*") || permissions.contains(permissionCode)) {
            return true;
        }
        int splitIndex = permissionCode.indexOf(':');
        return splitIndex > 0 && permissions.contains(permissionCode.substring(0, splitIndex) + ":*");
    }

    private UserAccount findContextUser(TenantContext context) {
        if (context.userId() == null) {
            return null;
        }
        return users.get(context.userId());
    }

    private boolean canAccessTenant(String tenantId, TenantContext context) {
        if (context.platformSuperAdmin()) {
            return true;
        }
        if (tenantId == null) {
            return false;
        }
        return tenantId.equals(context.tenantId());
    }

    private void ensureTenantAccess(String tenantId, TenantContext context) {
        if (!canAccessTenant(tenantId, context)) {
            throw new SecurityException("Cross-tenant access denied: " + tenantId);
        }
    }

    private UserSession toUserSession(UserAccount user) {
        return new UserSession(
            user.userId(),
            user.tenantId(),
            user.tenantCode(),
            user.username(),
            user.displayName(),
            user.userType(),
            user.orgId(),
            user.status(),
            user.roleCodes(),
            user.dataScope(),
            user.platformSuperAdmin()
        );
    }

    private TenantContext contextFrom(UserAccount user) {
        return new TenantContext(
            user.tenantId(),
            user.tenantCode(),
            user.userId(),
            user.username(),
            user.platformSuperAdmin()
        );
    }

    public record LoginRequest(String username, String password) {
    }

    public record LoginResponse(
        String token,
        UserSession user,
        Tenant tenant,
        PackagePlan packagePlan,
        List<PlatformModule> authorizedModules,
        List<MenuDefinition> menus,
        List<String> permissions
    ) {
    }

    public record DemoLogin(
        String username,
        String password,
        String displayName,
        String tenantCode,
        List<String> roleCodes,
        String userType
    ) {
    }

    private record DemoAccount(String username, String password, String userId, int sortOrder) {
    }

    private record UserAccount(
        String userId,
        String tenantId,
        String tenantCode,
        String username,
        String displayName,
        String userType,
        String orgId,
        String status,
        List<String> roleCodes,
        String dataScope,
        boolean platformSuperAdmin
    ) {
    }

    public record UserSession(
        String userId,
        String tenantId,
        String tenantCode,
        String username,
        String displayName,
        String userType,
        String orgId,
        String status,
        List<String> roleCodes,
        String dataScope,
        boolean platformSuperAdmin
    ) {
    }

    public record Tenant(
        String tenantId,
        String tenantCode,
        String tenantName,
        String contactName,
        String contactPhone,
        String status,
        String packageId,
        LocalDate expireTime,
        String remark,
        Instant createTime,
        Instant updateTime
    ) {
    }

    public record TenantUpsertRequest(
        String tenantCode,
        String tenantName,
        String contactName,
        String contactPhone,
        String status,
        String packageId,
        LocalDate expireTime,
        String remark
    ) {
    }

    public record PackagePlan(
        String packageId,
        String packageName,
        List<String> moduleCodes,
        int userLimit,
        int supplierLimit,
        int warehouseLimit,
        int validDays,
        int sortOrder
    ) {
    }

    public record PlatformModule(
        String moduleCode,
        String moduleName,
        String moduleType,
        String description
    ) {
    }

    public record TenantModuleGrant(
        String tenantId,
        String moduleCode,
        String moduleName,
        boolean enabled,
        LocalDate expireTime,
        String remark
    ) {
    }

    public record ModuleGrantRequest(boolean enabled, LocalDate expireTime, String remark) {
    }

    public record Organization(String orgId, String tenantId, String orgName, String parentId, String status) {
    }

    public record RoleDefinition(
        String roleId,
        String tenantId,
        String roleCode,
        String roleName,
        String dataScope,
        List<String> permissions
    ) {
    }

    public record MenuDefinition(
        String menuId,
        String menuName,
        String path,
        String moduleCode,
        List<String> roleCodes,
        List<String> permissions
    ) {
    }

    public record ButtonPermission(String permissionCode, String buttonName, String menuId, List<String> roleCodes) {
    }

    public record DataScopeDefinition(String dataScope, String dataScopeName, String description) {
    }

    public record DictionaryType(String dictId, String tenantId, String dictType, String dictName, String status) {
    }

    public record DictionaryItem(
        String itemId,
        String tenantId,
        String dictType,
        String itemValue,
        String itemLabel,
        int sortOrder,
        String status
    ) {
    }

    public record CodingRule(
        String ruleId,
        String tenantId,
        String ruleName,
        String prefix,
        String datePattern,
        int sequenceLength,
        int nextSequence,
        String status
    ) {
    }

    public record FileAsset(
        String fileId,
        String tenantId,
        String fileName,
        String fileType,
        String mimeType,
        long fileSize,
        String uploaderUserId,
        Instant createTime
    ) {
    }

    public record MessageRecord(
        String messageId,
        String tenantId,
        String receiverUserId,
        String messageTitle,
        String messageContent,
        String messageType,
        String readStatus,
        Instant createTime
    ) {
    }

    public record OperationLog(
        String logId,
        String tenantId,
        String operator,
        String action,
        String content,
        Instant createTime
    ) {
    }

    public record IntegrationLog(
        String logId,
        String tenantId,
        String systemCode,
        String endpoint,
        String status,
        String summary,
        Instant createTime
    ) {
    }
}
