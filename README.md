# 简序

**你的经历，值得被更好地看见。**

简序是一款本地简历工作台。导入文本型 PDF 或 Word（DOCX），核对经历、调整排版，再导出 PNG、PDF 或可编辑 Word。基础流程无需账号或 AI Key。需要时可以接入文字助手和照片助手。

[本次更新](#本次更新) · [查看成品](#工作台与成品) · [本地运行](#启动) · [AI 使用指南](docs/ai-guide.md)

[![简序首页：你的经历，值得被更好地看见](docs/home/hero.jpg)](#启动)

## 本次更新

**人物周刊**用宋体大姓名、朱红短线和紧凑的续页页眉，适合希望突出个人经历的社招简历。**成果卡片**是排版预设，把经历和对应成果组织在同一张卡片里，方便逐段阅读。

| 人物周刊 | 成果卡片 |
| --- | --- |
| <a href="product/public/examples/profile-weekly.png"><img src="product/public/examples/profile-weekly.png" width="300" alt="人物周刊虚构简历样张，宋体姓名和朱红栏目短线"></a> | <a href="product/public/examples/results-cards.png"><img src="product/public/examples/results-cards.png" width="300" alt="成果卡片虚构简历样张，将经历和成果分卡展示"></a> |

- **新风格**：工作台从 6 款扩到 11 款。进入「排版与形象 → 视觉风格 → 新增」，可选藏蓝弧光、黑白公文、青瓷索引、酒红简报和人物周刊。
- **成果卡片**：进入「排版与形象 → 排版」，在「社招预设」中查看样张并应用。

[查看更新提交](https://github.com/LINKGO123/jianxu-public/commit/09a3a2ef0a6ff1f6b882c3befb632c193c7af7e1)

## 首页导览

![从原稿出发：上传简历、整理内容、排版与形象、确认生成](docs/home/journey.jpg)

以下首页导览图展示原有的六款风格。当前工作台可选择 11 款。

![原有六款风格的首页展柜](docs/home/styles.jpg)

![好的建议，值得先看一眼：修改前后的示例卡片](docs/home/review.jpg)

## 工作台与成品

![简序工作台使用虚构简历展示分页预览、风格选择和排版设置](jianxu-preview.png)

[查看完整成品](jianxu-single-column.png)

## 同一份简历，两种排版

以下成品用同一份虚构简历、同一种视觉风格导出。切换布局时，经历内容保持原样。

| 单栏标准 | 左侧信息栏 |
| --- | --- |
| <a href="jianxu-single-column.png"><img src="jianxu-single-column.png" width="320" alt="单栏简历，栏目纵向排列"></a> | <a href="jianxu-sidebar.png"><img src="jianxu-sidebar.png" width="320" alt="左侧信息栏简历，个人信息和经历分栏呈现"></a> |

## 启动

需要 Node.js 22.13 或更新版本与 npm。

```sh
cd product
npm ci --ignore-scripts
npm run build
npm start
```

打开[本地工作台](http://127.0.0.1:4173/workbench/)。样例位于 [`product/tests/fixtures`](product/tests/fixtures)，均为测试用虚构简历。扫描件暂不支持 OCR。PDF 下载保留预览分页，文字为图片。DOCX 保留可编辑文字，分页可能随本机字体及 Word/WPS 变化。

## 怎么使用 AI

1. **文字助手**：在「AI 助手设置」选择 DeepSeek 或其他兼容服务并完成检查。回到「整理内容 → 文字 AI」，选择栏目、核对发送范围，再请求诊断。建议由你逐条核对。
2. **照片助手**：在设置里连接 OpenAI、千问或豆包 Seedream。到「排版与形象 → 照片」裁切照片，确认发送并生成候选，满意后再采用。
3. **MCP 扩展工具**：有自己的工具服务时，可在设置中连接，查看并明确授权只读工具，每次使用前还需确认参数。

AI 检查或使用可能产生服务商费用。指南包含密钥获取入口、虚构简历示例、费用说明和常见问题。 [打开 AI 使用指南](docs/ai-guide.md)

## 数据与连接

基本流程在当前浏览器里处理文件、保留草稿与生成下载。更换浏览器或访问地址会使用独立存储。可选 AI 或 MCP 连接需要主动配置和授权，连接密钥暂存在本机 Node 进程内存。请把 Node 服务留在本机使用。

## 检查与许可

进入 `product/`，可运行 `npm run typecheck`、`npm test` 及 `npm run check:static`。静态检查需要先构建。 [浏览器测试运行方式](product/tests/e2e/README.md)

项目自有代码采用 MIT。第三方依赖保留各自许可。公开版首页背景和风格示例使用本项目生成的替代素材。 [代码许可证](LICENSE) · [依赖说明](product/DEPENDENCIES.md) · [公开版素材](product/public/ASSETS.md)
