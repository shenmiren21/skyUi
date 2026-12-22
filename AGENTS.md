# 在项目中采用 Ferry UI

当用户要求使用 Ferry UI 时，先阅读 DESIGN.md、tokens.json 和 examples/preferences.html。检查项目已有框架、主题、组件与无障碍能力。复用现有基础组件并映射本主题。按用户指定范围实现，不引入 Ferry 的设备业务、模拟状态栏或预览站外壳。

- 手机默认 mobile，浏览器默认 web，桌面窗口默认 desktop。独立处理窗口变窄与文字放大。样式作用域为 .fy，指定 data-fy。原生项目映射到平台控件。
- 共享语义颜色、图标、控件状态和玻璃层级。优先使用 ferry.css。若修改基准，请编辑 tokens.json 或 components.css 并运行 python build.py。
- 保留深灰主色、彩色分类图标、白色卡片和胶囊滑块。用户明确指定的新主题优先。
- 实际实现交互与业务数据绑定，并测试窄屏、键盘操作、焦点、禁用和取消。交付时说明新增组件、测试结果和未验证的平台。
