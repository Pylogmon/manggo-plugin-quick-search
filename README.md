# Manggo 快捷搜索插件

一个 Manggo 划词动作插件。选中文本后点击“快捷搜索”，即可使用配置的搜索引擎在系统默认浏览器中搜索。

## 功能

- 仅在选区包含非空文本时显示动作。
- 在“划词助手”的动作设置中通过下拉菜单选择搜索引擎。
- 支持 Google、Bing、百度、DuckDuckGo、搜狗、360 搜索和 Brave Search。
- 默认使用 Google，动作安装后默认启用。

## 安装

运行：

```bash
npm run package
```

然后在 Manggo 的“插件管理”页面安装 `dist/manggo-plugin-quick-search.mplugin`。安装完成后，可在“划词助手”的动作列表中点击“快捷搜索”右侧的编辑按钮选择搜索引擎。

## 开发

运行测试：

```bash
npm test
```

插件格式和 API 参考 [Manggo 原生插件开发指南](https://github.com/Pylogmon/manggo-plugin/blob/main/README.md)。
