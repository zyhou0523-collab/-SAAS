# MySQL 鍒濆鍖栭獙璇佹姤鍛?
妫€鏌ユ棩鏈燂細2026-07-08

## 缁撹

MySQL Real Backend dev 搴撳凡瀹屾垚鍒濆鍖栵細

- MySQL 鏈嶅姟锛歚MYSQL80`锛岀姸鎬?`Running`
- 绔彛锛歚127.0.0.1:3306`
- 鐗堟湰锛?.0.46
- 鏁版嵁搴擄細`supply_chain_saas_dev`
- 瀛楃闆嗭細`utf8mb4`
- 鎺掑簭瑙勫垯锛歚utf8mb4_0900_ai_ci`

鏈姤鍛婁笉璁板綍鏈満鏁版嵁搴撳瘑鐮併€傚惎鍔ㄥ拰鍒濆鍖栧懡浠ょ粺涓€浣跨敤 `<mysql-password>` 鍗犱綅銆?
## 鎵ц鍘熷垯

- 鏈墽琛?`DROP DATABASE`銆?- 鏈洸鐩垹闄ゅ凡鏈夋暟鎹簱銆?- 鍒涘缓鐙珛寮€鍙戝簱 `supply_chain_saas_dev`銆?- SQL 鍒濆鍖栦紭鍏堟墽琛屽綋鍓?Java Mapper 瀵归綈鐨?`platform_* + mdm_* + srm_*` 涓荤嚎銆?- `backend/sql/mysql` 鏄?`sys_* + mdm_*` 鑻ヤ緷鍏煎鍩虹嚎锛屾湰杞湭浣滀负褰撳墠 Spring Boot 涓荤嚎鎵ц銆?
## 宸叉墽琛?SQL 椤哄簭

1. `backend/sql/migration/V202607071200__platform_foundation_schema.sql`
2. `backend/sql/migration/V202607071300__platform_permission_relations.sql`
3. `backend/sql/platform-mdm-schema.sql`
4. `backend/sql/platform-mdm-demo-data.sql`
5. `backend/sql/platform-foundation-demo.sql`
6. `backend/sql/seed/202607071300_platform_permission_menu_demo.sql`
7. `sql/mysql/srm/001_srm_schema.sql`
8. `sql/mysql/srm/002_srm_init_data.sql`
9. `sql/mysql/srm/003_srm_demo_data.sql`
10. `sql/mysql/srm/004_srm_supplier_demo_data.sql`
11. `sql/mysql/srm/005_srm_sourcing_demo_data.sql`
12. `sql/mysql/srm/006_srm_purchase_order_demo_data.sql`
13. `sql/mysql/srm/007_srm_delivery_notice_demo_data.sql`
14. `sql/mysql/srm/008_srm_fulfillment_reconciliation_invoice_demo_data.sql`

## 鍒濆鍖栬繃绋嬮棶棰?
Windows 涓枃璺緞涓嬩娇鐢?`mysql source` 鍜?PowerShell `Get-Content | mysql` 浼氶€犳垚璺緞鎴栦腑鏂囩紪鐮侀棶棰樸€傛渶缁堜娇鐢?`cmd /c mysql --default-character-set=utf8mb4 ... < "缁濆璺緞.sql"` 鎵ц鍚腑鏂?demo 鏁版嵁鐨勮剼鏈紝涓枃鍐欏叆姝ｅ父銆?
`sql/mysql/srm/006_srm_purchase_order_demo_data.sql` 鍘熷绗笁琛岄噰璐鍗?demo 鏁版嵁缂哄皯閲戦瀛楁锛屾墽琛屾椂鎶ワ細

```text
ERROR 1136 (21S01): Column count doesn't match value count at row 3
```

鏈疆浠呬慨姝ｈ demo SQL 琛岀殑閲戦瀛楁锛屾湭淇敼涓氬姟閫昏緫浠ｇ爜銆?
## 鍏抽敭琛ㄦ暟鎹噺

| 琛?| 琛屾暟 |
| --- | ---: |
| `platform_package` | 4 |
| `platform_tenant` | 2 |
| `platform_user` | 9 |
| `platform_menu` | 50 |
| `platform_role_menu` | 200 |
| `mdm_supplier` | 3 |
| `mdm_material` | 4 |
| `mdm_warehouse` | 3 |
| `srm_module_config` | 4 |
| `srm_dashboard_metric_demo` | 71 |
| `srm_supplier_profile` | 12 |
| `srm_inquiry` | 4 |
| `srm_quotation` | 4 |
| `srm_price_compare` | 4 |
| `srm_purchase_order` | 5 |
| `srm_delivery_notice` | 5 |
| `srm_fulfillment_result` | 6 |
| `srm_reconciliation` | 6 |
| `srm_invoice` | 5 |

## 涓枃鏁版嵁鎶芥牱

宸茬‘璁?MySQL 涓瓨鍦ㄤ腑鏂囨紨绀烘暟鎹紝渚嬪锛?
- `CATL 鐢佃姱渚涘簲鍟哷
- `DHL 浠撳偍鐗╂祦`
- `CATL 鍗庡崡渚涘簲鍟哷
- MDM 鍗曚綅锛歚浠禶銆乣绠盽

PowerShell `ConvertTo-Json` 杈撳嚭涓儴鍒嗕腑鏂囨樉绀?mojibake锛屾槸缁堢缂栫爜鏄剧ず闂锛屼笉浠ｈ〃鏁版嵁搴撳瓨鍌ㄤ贡鐮併€?
## 鏁版嵁搴撳綋鍓嶅畾浣?
褰撳墠鏁版嵁搴撲负 Real Backend dev 鍩虹嚎锛屽彲鐢ㄤ簬锛?
- 鍚庣鍚姩楠岃瘉
- SRM dashboard 鏌ヨ楠岃瘉
- mapper/schema 瀵归綈闂鎺掓煡
- 5.7 鍓嶅悗绔悓姝ュ紑鍙戠殑鐪熷疄搴撳熀绾?
灏氭湭瀹屾垚锛?
- Docker MySQL 鍒濆鍖栭獙璇?- 鐢熶骇绾ц处鍙锋潈闄愭媶鍒?- 鏁版嵁搴撹縼绉诲伐鍏疯嚜鍔ㄥ寲
- 瀹屾暣鍐欐帴鍙ｄ簨鍔′笌鍥炴粴楠岃瘉
