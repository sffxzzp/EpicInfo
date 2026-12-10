EpicInfo
======
将匹配于[其乐社区](https://keylol.com)中的 Epic 游戏链接，并变更已拥有游戏的链接颜色。

同步网页使用[Steam 帐号信息同步](https://steamdb.keylol.com/sync)页面。

脚本发布页面：[\[脚本\]Epic拥有游戏链接变色](https://keylol.com/t640860-1-1)

自动构建状态：[![Update](https://github.com/sffxzzp/EpicInfo/actions/workflows/update.yml/badge.svg)](https://github.com/sffxzzp/EpicInfo/actions/workflows/update.yml)

## 功能

- 字典：`namespace.json`（本体）、`offerid.json`（订单）、`item.json`（游戏库）、`patch.json`（人工补丁），构建时增量更新并自动清理 `--` 污染条目。
- 匹配：链接统一规范化为 `p/<slug>` 或 `bundles/<slug>`，以 `Set` 查表，不再逐条编译正则。
- 字典加载：首次使用时从 Fastly jsDelivr 拉取，失败回退 GitHub Raw；按 ETag 条件更新，24 小时内使用本地缓存，接口异常时保留旧缓存。
- 普通版：订单历史增量同步，日常只拉取新订单；支持购买与 Key 激活记录。
- 增强版：OAuth 游戏库同步，使用 `catalogItemId` 精确匹配，可选读取 entitlements 补全 DLC。
- 两版脚本菜单均提供“强制刷新/重新同步”入口，同步页重置按钮会同时清除增量游标与库存。
