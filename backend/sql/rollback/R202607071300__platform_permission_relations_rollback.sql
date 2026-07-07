-- Rollback for V202607071300__platform_permission_relations.sql.
-- Use only before SRM business tables are created.

DROP TABLE IF EXISTS platform_tenant_menu;
DROP TABLE IF EXISTS platform_role_menu;
DROP TABLE IF EXISTS platform_user_role;
