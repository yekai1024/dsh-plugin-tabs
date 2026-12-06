# @local/dsh-plugin-tabs

插件管理页的**标签式分组**插件：把已安装插件按自定义分组整理，分组以**标签页（tab）**形式排在列表上方，点一下标签立即切换，无需进入文件夹再返回。

与 dsh-asuta-plugin-folders 的差异：

- 名称是「插件管理」，不是「文件夹」。
- 分组切换是标签页直切，不是文件夹进出导航。
- 标签页本身即可作为拖拽目标：把插件卡片拖到某个标签上就完成归类。
- 分组顺序即标签顺序（数据顺序），双击标签可重命名。

## 结构

- `index.js` — 服务端：持久化 `~/.dsh/profiles/desktop/.plugin-tabs/layout.json`（groups + members），HTTP 路由 `/plugin-tabs/api/layout`（GET 读 / POST 写：create/rename/remove/move/reorder），临时文件 + rename 原子写。
- `client.js` — 前端：注入 `plugins.tab` 槽位注册「插件管理」标签页；插件列表来自 `ctx.remote.pluginManager.listBundles()` 过滤 `installed`；HTML5 拖拽归类 + 下拉移动 + 双击重命名。
- `cordis.patch.yml` — `insert: id plugin-tabs, name @local/dsh-plugin-tabs`。

## 安装

在 DSH 会话中 `plugin_manager action=install_bundle target=link:<本目录绝对路径>`，然后重启 DSH 生效。卸载原 folders 插件与本插件互不影响（数据目录分别为 `.plugin-folders` 与 `.plugin-tabs`）。
