-- Aggregated schema entry for manual MySQL initialization.
-- Run with the MySQL client from backend/sql/schema, or use deploy/mysql-init in Docker.

SOURCE ../migration/V202607071200__platform_foundation_schema.sql;
SOURCE ../migration/V202607071300__platform_permission_relations.sql;
SOURCE ../platform-mdm-schema.sql;
