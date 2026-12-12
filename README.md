# Hachile Build

<div align="center"><img alt="Tests: Node test runner" src="https://img.shields.io/badge/tests-node%20test-blue"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-green"> <img alt="Version: 1.0.0" src="https://img.shields.io/badge/version-1.0.0-lightgrey"> <img alt="Language: JavaScript" src="https://img.shields.io/badge/language-JavaScript-orange"></div>

[Hachile Build](https://build.hachile.org/) 是 GPDdev 的公开项目看板。想知道一个项目可以用到哪一步，打开卡片就能看到已完成的功能、接下来的计划和最近一次更新。想帮忙验证功能，可以从[测试任务](https://build.hachile.org/#testing)中挑一项，按步骤操作并反馈结果。

[使用看板](#使用看板) / [本地预览](#本地预览) / [维护项目](#维护项目) / [测试与部署](#测试与部署) / [贡献与许可](#贡献与许可)

## 使用看板

- [项目看板](https://build.hachile.org/#board)支持按状态筛选，按 `/` 搜索名称、简介或域名。浏览器会在本机记住网格或列表视图。
- [路线图](https://build.hachile.org/#roadmap)按开发、测试和交付分栏。卡片里的分数表示已完成的里程碑数和总数，每个里程碑计一次。
- [更新日志](https://build.hachile.org/#updates)按日期汇总不同项目的版本和功能变化。
- [英文界面](https://build.hachile.org/?lang=en)同样支持以上功能。切换语言时保留当前栏目。

反馈表单会把内容带到默认邮件客户端或 GitHub 新建 Issue 页面。请在那里确认发送。GitHub Issue 对外公开，请勿附带账号凭据和个人资料。Build 没有收集表单内容的后端。

## 本地预览

下载本仓库，在根目录运行以下命令。页面使用原生 HTML、CSS 和 JavaScript 模块，无需打包或安装前端依赖。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

打开 [本地看板](http://127.0.0.1:8000/)。请通过 HTTP 加载 JavaScript 模块。站群助手 Hachi 从 site.hachile.org 加载，离线时仍可浏览本地项目数据。

## 维护项目

项目数据随网站一起发布，在 [projects.js](./projects.js) 中手动维护。新增项目还需要在 [art.js](./art.js) 中按同一 ID 补充 SVG 图标。应用逻辑和样式分别在 [app.js](./app.js) 和 [style.css](./style.css)。

| 字段 | 写法 |
| --- | --- |
| `id`、`path` | 子域名前缀和可选的站内路径，例如 `learn`、`#samples` |
| `name`、`summary` | 每项按简体中文、英文排列 |
| `done`、`next` | 已完成和下一步的双语里程碑列表 |
| `test` | 可选的双语测试步骤。存在时以 `next` 第一项作为测试目标，步骤中应写明预期结果 |
| `updates` | 按时间倒序排列，每条包含 YYYY-MM-DD 日期、中文内容和英文内容 |

带有测试步骤的项目归入“邀请测试”。其余项目有后续里程碑时归入“开发中”，全部完成时归入“已上线”。更新前请确认项目入口可达，并区分可以使用的功能和后续计划。

## 测试与部署

建议用 Node.js 24 执行以下检查。

```sh
node --check app.js
node --test test/projects.test.mjs
```

测试覆盖项目 ID 与图标、双语字段、状态分类和日志日期。发布前请在窄屏和桌面浏览器检查筛选、详情弹窗及反馈链接。GitHub Pages 从 `main` 分支根目录发布，`CNAME` 指向 `build.hachile.org`，`.nojekyll` 保留静态文件原样。

## 贡献与许可

欢迎通过 [Issues](https://github.com/GPDdev/build.hachile.org/issues) 提交可复现的问题，或在拉取请求中附上变更依据、双语文案和测试结果。项目代码采用 [MIT 许可证](./LICENSE)。外部站点内容及相关商标归各自权利人所有。
