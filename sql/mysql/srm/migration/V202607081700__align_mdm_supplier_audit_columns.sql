-- Stage 5.6.11: align mdm_supplier with SRM mapper and platform baseline audit columns.
-- This migration is additive only. It does not drop or overwrite existing master data.

ALTER TABLE mdm_supplier
  ADD COLUMN create_by VARCHAR(64) NOT NULL DEFAULT 'system' COMMENT 'Creator' AFTER remark,
  ADD COLUMN update_by VARCHAR(64) NOT NULL DEFAULT 'system' COMMENT 'Updater' AFTER create_time,
  ADD COLUMN del_flag CHAR(1) NOT NULL DEFAULT '0' COMMENT 'Delete flag' AFTER update_time;

UPDATE mdm_supplier
SET create_by = 'system',
    update_by = 'system',
    del_flag = '0'
WHERE del_flag = '0';
