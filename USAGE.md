# Wuxian Outline Icons

39 个分类。新增「表格与数据」「无障碍」，并在原有「IT」「商务」中补充研发工作流与数据看板。64 个新用途，每个都提供线性和面性 SVG，以及与静态款配套的独立动效。

- 表格与数据：冻结、合并拆分、透视、条件格式、表格校验、CSV 等。
- 无障碍：键盘导航、焦点、字幕、阅读辅助、减少动态等。
- IT / 商务：分支、草稿合并请求、回滚、流水线、桑基图、同期群等。

旧版 SVG 路径保留。旧的 37 个批量扩展分类依然由 expansion-index.json 管理；新增分类和新图标见 variants-index.json，全部独立动效见 animated-index.json。

## 离线查看

双击 [docs/index.html](docs/index.html)。打开后直接看到搜索和列表。页脚说明已移除，完整许可保留在项目文件中。网格默认只显示图形，每页最多 360 个，滚入视野后才渲染 SVG。网格按图形实际边界做视觉对齐。鼠标悬停时当前图标放大、变紫并循环播放；周围图标轻微放大并染成较淡的紫色，离中心越远，放大和着色越弱。移开后都恢复原状。点开详情才显示名称、样式、复制与下载。手机可直接点开详情，键盘可用 Tab 后回车。系统开启「减少动态」时，不自动放大或播放。

## 网站标志

项目源码 brand/ 中包含 wuxian-icons-logo.svg 横版标志、wuxian-icons-mark.svg 方形 WI 标志和 favicon.ico。离线 HTML 已嵌入标志和 ICO，无需联网或另外拷贝图标文件。

## npm

    npm install ./wuxian-outline-icons-2.5.6.tgz

    import { getIcon } from 'wuxian-outline-icons/categories/tables'
    import { getIcon as motion } from 'wuxian-outline-icons/animated/tables'
    import accessibleSvg from 'wuxian-outline-icons/icons/variants/accessibility/access-focus-visible.svg'

    const freezeCol = getIcon('grid-freeze-column')
    const freezeColSolid = getIcon('grid-freeze-column-solid')
    const freezeColMotion = motion('in-tables-grid-freeze-column')

不安装 npm 也能从 从 Release 另行下载的 SVG 压缩包 提取独立 SVG。动效是自包含的 SVG CSS。悬停循环只发生在图库中，不会修改下载的 SVG 编排。Web 预览中的键盘焦点、缩放、字幕等是图标素材，实际应用需另外实现对应的无障碍功能。

## 构建和维护

运行 npm run build、npm test、npm run preview:build。新增造型由 scripts/workflow-icons.mjs 定义，与现有视觉规范共用 SVG 发布和离线预览流程。第三方来源与许可见 THIRD_PARTY_NOTICES.md。
