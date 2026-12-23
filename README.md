# Ferry UI 2.8.0 · 三端共用设计参考

从 Ferry-AddDevice-v2.html 提取。手机端采用添加设备面板的尺寸，网页和桌面是扩展方案。应用端指 Windows、macOS 等桌面窗口。交付范围是视觉规范、可用的 Web 样式、交互示例和原生端常量。

## 从这里开始

1. 双击 index.html。首页为组件工作台，侧栏可选择 60 组组件，顶部可切换三端预览。切换平台，在组件工作台查看或复制 HTML，在变量页复制色值，在图标页复制 SVG。若浏览器限制剪贴板，会显示可手动复制的文本。
2. 打开 examples/preferences.html。这个阅读偏好页只依赖 ferry.css，展示如何在新业务里复用控件。可直接复制这两个文件，保留相对路径。
3. 给 Coding Agent 使用时，把整个目录放入项目，让它先读 AGENTS.md 和 DESIGN.md。原生项目从 native/ 取值。
4. 需要改变主题时，先在项目容器覆盖变量。需要修改全局基准时，修改 tokens.json，然后执行 python build.py。脚本使用 Python 3.9+ 标准库，重建 ferry.css、原生常量和参考页。调整组件实现请编辑 components.css。重新打开页面查看结果。

## 最小接入

```html
<link rel="stylesheet" href="./ferry.css">
<section class="fy" data-fy="mobile">
  <h2 class="fy-label">阅读</h2>
  <div class="fy-card">
    <label class="fy-row">
      自动翻页
      <input type="checkbox" role="switch" class="fy-switch" checked>
    </label>
  </div>
</section>
```

将 data-fy 改为 web 或 desktop 即可换密度。宿主负责布局与断点，示例页面的导航和业务状态不随 CSS 注入。Electron、Tauri、WebView 可以直接引入。原生应用按平台组件实现，不能直接加载 CSS 来改变原生控件。

## 使用与边界

- CSS 只作用于 .fy 容器。示例里用于展示参考站的 header、nav 等样式不属于公共样式。
- 组件页复制的是样式结构。按钮动作、数据保存、对话框调用由宿主接入。参考页的重置只影响当前预览。
- 图标来自用户提供的原型。以 SVG 内联方式使用可继承 currentColor。对外发布前确认项目有权使用相关资源。
- native/Ferry.swift 和 Ferry.kt 提供手机端常量，未经过原生工具链编译或真机验收。SwiftUI 使用 pt，Compose 布局使用 dp，字号使用 sp。示例数值是视觉起点。启用系统文字缩放和原生语义，给图标按钮提供可访问名称。

## 2.0 添加设备组件

打开 examples/device.html 查看独立表单。引入 ferry.css 和 device.js 后，复制工作台内的系统选择器或输入行示例。示例代码包含整组表单及状态。名称和地址必填，切换 Mac、Windows、Linux 联动默认协议和端口，手动修改端口后再次切换会重设端口。重复放置表单时请为每一个 os-options 及其 aria-controls 分配唯一值。

- 在表单上监听 ferry-add，event.detail 提供 deviceName、host、port、system、protocol。由宿主决定如何保存。取消会清空输入并派发 ferry-cancel。
- 独立导航栏和操作按钮示例只含视觉结构，宿主需要绑定事件。工作台背景只用于观察透明材质，不随组件导出。
- 弹层菜单支持方向键和 Esc。应用端初始输入以实际项目数据为准。代码区导出当前预览值，请使用示例数据。

## 2.1 三端预览和 Agent 管理

手机端在宽屏同时展示列表、设置与添加表单，1010 px 及以下切换单屏。网页端为设备卡片和右侧设置，桌面端为可搜索侧栏和偏好窗口。调整和新增只保留在本页内存中。示例不执行远程连接或数据同步。

在组件工作台选择 Agent 管理，或者打开 examples/agent-gallery.html 对照三个独立实例。最小示例在 examples/agents.html。组件独立使用时只需要以下两行。

```html
<script src="agent-panel.js" defer></script>
<ferry-agents view="list"></ferry-agents>
```

view 支持 list、all、detail、off、picker 和 usage。设置 favorites 属性可从收藏开始。监听 agent-change 事件可获取 detail.name、detail.modelLabel、detail.on、detail.level 和 detail.flags。模型切换、收藏和开关仅影响当前组件。刷新和切换工作台示例会重建实例。额度、速度、服务商和模型名称均为界面演示数据。图标采用 Ferry 分类图标，未接入真实服务或系统代理。

修改 agent-panel.js 后运行 python build.py 生成总预览页。agent-gallery.html 是本版本的独立快照。

## 2.2 独立组件
在 ferry-agents 元素上添加 standalone 属性可隐藏应用外壳。view="list" 显示可展开列表，view="detail" 显示单项配置，view="picker" 直接显示模型选择器。示例名称均为占位数据。

## 2.4 数据组件

8 个独立 Web Components 的使用方式见 INSIGHTS.md。组合示例位于 examples/insights.html。

## 2.5 管理界面组件

打开 examples/console.html 查看 6 类共 16 个示例。17 个自定义元素的用法见 CONSOLE.md。

## 2.6 检索、分配与版本管理

独立预览见 examples/workflow.html。可将 workflow.js 单独复制到项目，输入参数与事件见 WORKFLOW.md。

## 上下文详情

引入 context-detail.js，默认展示示例卡片。添加 popup 属性可点击展开，按 Esc 或点击外部关闭。传入 data 替换整个示例，空会话传入仅含 capacity 的对象。组件不读取真实会话或调用服务。

~~~html
<fy-context-detail id="usage" popup></fy-context-detail>
<script src="./context-detail.js"></script>
<script>
document.querySelector('#usage').data = {
  capacity: 100000, compressions: 1, speed: 32.6,
  parts: [['消息', 32000], ['工具', 7000]],
  threads: [['主线程', 55000, 0.22], ['子智能体', 5000, 0.04]],
  cached: 50000, uncached: 8000, output: 2000,
  costs: [0.10, 0.08, 0.08]
}
</script>
~~~

Token 数使用原值。parts 为当前窗口的互斥分类，剩余空间自动计算。threads 每行依次为名称、累计 Token、美元费用。用量条按 Token 绘制，金额后的百分比按费用计算。costs 顺序为未缓存输入、缓存读取、输出的美元费用，费用条按金额绘制。累计统计应由调用方提前汇总，显示值独立四舍五入。

## 添加新模型

引入 model-form.js 后使用 `<fy-model-form></fy-model-form>`。variant 为 0、本地空表单，1、多选示例，2、自定义接口。切换预设会清空名称、地址输入、密钥和模型选择，并填入预设地址。

监听组件上的 fy-model-action 事件。detail.action 为 fetch、test、use、save 或 cancel。detail.config 和元素的 value 提供不含 API Key 的配置，取消时 config 为 null。预览不访问网络、不持久化。接入业务时同步调用 event.preventDefault() 接管操作，按需通过组件 apiKey 属性读取输入。调用 setModels(字符串数组) 更新候选项，setStatus(消息, 是否错误) 显示操作结果。请勿在演示中输入真实密钥。

## 悬浮与加载

引入 ferry.css、floating.js，在带有 class="fy" 和 data-fy="mobile"、"web" 或 "desktop" 的容器内使用。

- fy-floating-nav 的内容是标题，voice 属性显示语音按钮。fy-action 事件提供 back、wave、more。
- fy-skeleton 默认展示列表占位，添加 grid 属性切换到图片网格。

- fy-controls 包裹原生按钮，通过 data-action 指定操作，监听 fy-action 的 detail.action。阻止默认事件可取消选中项切换。业务操作由应用实现。
- fy-greeting、fy-suggest、fy-outline、fy-notice、fy-bubble、fy-progress、fy-reactions、fy-dock、fy-overlay、fy-media 和 fy-tools 可独立组合。图片工具栏以 --fy-media 设置背景图，预览只演示工具选择，不修改图片。

工作台可直接复制每个示例。示例不执行订阅、分享或删除。
