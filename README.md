# 简序

**你的经历，值得被更好地看见。**

**有一份旧简历？用简序改成你想投递的样子。**

把 PDF 或 Word 导入简序，核对经历、选个版式，再下载成图片、PDF 或可编辑的 Word。整个流程可以在自己的电脑上完成，无需注册，也可以跳过 AI。

[看全部风格样张](#11-款简历风格) · [查看成品](#工作台与成品) · [本地运行](#启动) · [AI 使用指南](docs/ai-guide.md)

[![简序首页：你的经历，值得被更好地看见](docs/home/hero.jpg)](#启动)

## 11 款简历风格

点图片看原尺寸。前两行是这次更新的五款风格和成果卡片，后两行是六款经典风格。样张使用虚构简历。

| 人物周刊 | 藏蓝弧光 | 黑白公文 |
| --- | --- | --- |
| <a href="product/public/examples/profile-weekly.png"><img src="product/public/examples/profile-weekly.png" width="220" alt="人物周刊简历样张"></a><br>大号宋体姓名，栏目用短红线 | <a href="product/public/examples/navy-arc.png"><img src="product/public/examples/navy-arc.png" width="220" alt="藏蓝弧光简历样张"></a><br>深蓝弧形页头 | <a href="product/public/examples/ink-brief.png"><img src="product/public/examples/ink-brief.png" width="220" alt="黑白公文简历样张"></a><br>宋体标题，双线页眉 |

| 青瓷索引 | 酒红简报 | 成果卡片（排版预设） |
| --- | --- | --- |
| <a href="product/public/examples/celadon-index.png"><img src="product/public/examples/celadon-index.png" width="220" alt="青瓷索引简历样张"></a><br>青绿色方块标出栏目 | <a href="product/public/examples/wine-report.png"><img src="product/public/examples/wine-report.png" width="220" alt="酒红简报简历样张"></a><br>酒红页头，浅色栏目带 | <a href="product/public/examples/results-cards.png"><img src="product/public/examples/results-cards.png" width="220" alt="成果卡片（排版预设）简历样张"></a><br>把一段经历和它的成果放在一起 |

| 编辑式杂志 | 法式编辑 | 几何极简 |
| --- | --- | --- |
| <a href="product/public/examples/editorial.png"><img src="product/public/examples/editorial.png" width="220" alt="编辑式杂志简历样张"></a><br>深绿配宋体标题 | <a href="product/public/examples/atelier.png"><img src="product/public/examples/atelier.png" width="220" alt="法式编辑简历样张"></a><br>暖金色搭配衬线字 | <a href="product/public/examples/grid.png"><img src="product/public/examples/grid.png" width="220" alt="几何极简简历样张"></a><br>蓝灰配色，字形简洁 |

| 北欧极简 | 开发者 | 东京现代主义 |
| --- | --- | --- |
| <a href="product/public/examples/nordic.png"><img src="product/public/examples/nordic.png" width="220" alt="北欧极简简历样张"></a><br>青灰配色，版面清爽 | <a href="product/public/examples/developer.png"><img src="product/public/examples/developer.png" width="220" alt="开发者简历样张"></a><br>墨绿配等宽字 | <a href="product/public/examples/tokyo.png"><img src="product/public/examples/tokyo.png" width="220" alt="东京现代主义简历样张"></a><br>朱红点缀，标题醒目 |

想试在自己的简历上？在第三步「排版与形象」点「视觉风格」。找成果卡片时，点「排版 → 社招预设」。

[查看本次更新](https://github.com/LINKGO123/jianxu-public/commit/09a3a2ef0a6ff1f6b882c3befb632c193c7af7e1)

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

电脑需要 Node.js 22.13 或更新版本。打开终端，在项目目录依次运行以下命令。

```sh
cd product
npm ci --ignore-scripts
npm run build
npm start
```

命令跑完后，用浏览器打开工作台。你可以先用虚构简历试一遍。 [打开本地工作台](http://127.0.0.1:4173/workbench/) · [下载虚构简历](product/tests/fixtures)

- **导入**支持能选中文字的 PDF 和 DOCX。扫描件暂时无法识别文字。
- **下载**可选 PNG、PDF 和 Word。PDF 的页面和预览一致，文字是图片。Word 可以继续编辑，打开后分页可能变化。

## AI 能帮我做什么？

- **检查文字**。比如让它指出哪段工作经历少写了成果，或列出你需要补充的信息。
- **试试头像造型**。用选好的照片生成一张候选图，满意后再换到简历上。

第一次用，从工作台顶部的「AI 助手设置」开始。选好服务，再填入从那个服务商申请的密钥（API Key）。检查连接和使用 AI 都可能由服务商收费。 [跟着步骤设置 AI](docs/ai-guide.md)

## 我的简历会发出去吗？

导入、编辑、排版和下载都在本机进行。草稿存在当前浏览器里。只有你确认发送时，所选文字或照片才会发给你连接的 AI 服务。密钥临时保存在本机，断开连接或重启后要重新填写。

## 检查与许可

进入 `product/`，可运行 `npm run typecheck`、`npm test` 及 `npm run check:static`。静态检查需要先构建。 [浏览器测试运行方式](product/tests/e2e/README.md)

项目自有代码采用 MIT。第三方依赖保留各自许可。公开版首页背景和风格示例使用本项目生成的替代素材。 [代码许可证](LICENSE) · [依赖说明](product/DEPENDENCIES.md) · [公开版素材](product/public/ASSETS.md)
