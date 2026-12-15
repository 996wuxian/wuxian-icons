# Wuxian Icons

圆角 SVG 图标库，包含 39 个分类，支持独立 SVG、ESM / CommonJS 导入和动效。

- [离线图标库](docs/index.html)：双击打开即可使用。搜索、动效和品牌素材均已内嵌。
- [使用指南](USAGE.md)：npm 安装、SVG 导入及动效示例。

## 开发

建议使用 Node.js 22（最低 20）。在仓库根目录运行：

~~~sh
npm run build
npm test
npm run preview:build
~~~

- data/：图标目录、分类、布局和动画的输入数据。
- scripts/：SVG、npm 模块和预览页的构建脚本及共用逻辑。
- tests/：图标、动效和 npm 导出测试。
- site-src/：图库 HTML 模板和浏览器运行代码。
- docs/：生成的 GitHub Pages 网站入口；发布目录选 /docs。
- brand/：WI 品牌素材和字体许可。
- 根目录的 manifest.json 与各个 *-index.json 是 npm 的公开数据出口，路径保持不变。

icons/ 和 dist/ 由构建生成，不提交到 Git；npm pack 会运行构建与测试。发布时可将 .tgz 和 SVG 压缩包作为 GitHub Releases 附件。

## 许可

[项目 MIT 许可](LICENSE) · [Tabler MIT 许可](LICENSE-TABLER) · [第三方声明](THIRD_PARTY_NOTICES.md)
