-- Migration marker for the RuoYi-compatible sys_*/mdm_* baseline.
-- For a fresh database, execute:
--   SOURCE backend/sql/mysql/001_schema.sql;
--   SOURCE backend/sql/mysql/002_init_data.sql;
--   SOURCE backend/sql/mysql/003_demo_data.sql;
-- This marker gives migration tools a stable stage record without changing the current platform_* runtime schema.

CREATE TABLE IF NOT EXISTS sys_schema_version (
  version_id BIGINT NOT NULL AUTO_INCREMENT,
  version_no VARCHAR(64) NOT NULL,
  description VARCHAR(255) NOT NULL,
  installed_by VARCHAR(64) NOT NULL DEFAULT 'system',
  installed_on DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  success TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (version_id),
  UNIQUE KEY uk_sys_schema_version_no (version_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Schema baseline version marker';

INSERT IGNORE INTO sys_schema_version
(version_no, description, installed_by)
VALUES
('202607071400', 'RuoYi-compatible sys and MDM baseline scripts prepared', 'system');
