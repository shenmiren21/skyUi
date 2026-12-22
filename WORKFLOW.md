# 工作流组件

在 examples/workflow.html 查看独立示例，在 index.html 复制单个实例。仅需 workflow.js，样式和图标已内联。组件不读写业务存储。移动端和桌面端使用 WebView 时可直接引入，原生控件需自行映射。

~~~html
<script src="workflow.js" defer></script>
<fy-profiles id="view"></fy-profiles>
<script>
customElements.whenDefined('fy-profiles').then(() => {
  const el = document.querySelector('#view')
  el.data = {title:'排版', active:0, items:[{name:'宽松'}, {name:'紧凑'}]}
  el.addEventListener('fy-change', e => console.log(e.detail.action, e.detail.data))
})
</script>
~~~

通过 config 属性传初始 JSON，或在注册后设置元素的 data 属性。重新赋值会清空内部搜索与展开状态。items 可追加业务 id。fy-change 冒泡并返回 action、index、data。index 是操作前的下标，cell 按行展开，column 为列号。持久化、权限校验、版本恢复和差异计算由宿主实现。仅使用可信配置。通过 --fy-accent、--fy-card、--fy-ink、--fy-radius 调整外观。

## fy-finder · 记录检索

搜索标题与正文，点击标题展开详情，星标可切换收藏。

~~~json
{"title": "项目记录", "items": [{"name": "移动端交互评审", "text": "筛选器与底部面板的调整", "detail": "筛选器保留上次选择，底部面板支持滑动关闭。", "time": "10:36", "pinned": true}, {"name": "资料归档", "text": "整理本周设计稿和交付文件", "detail": "按月份整理原稿，并保留修改记录。", "time": "昨天"}, {"name": "图标规范", "text": "统一工具栏中的线条粗细", "detail": "小尺寸图标统一使用 1.5 像素线宽。", "time": "周一"}]}
~~~

## fy-matrix · 分配矩阵

单格分配或按列批量选择。短横线表示部分选中。

~~~json
{"title": "资料分配", "columns": ["设计", "研发", "运营"], "items": [{"name": "品牌素材", "values": [true, false, true]}, {"name": "交互原型", "values": [true, true, false]}, {"name": "接口文档", "values": [false, true, false]}, {"name": "发布清单", "values": [true, true, true]}]}
~~~

## fy-transfer · 双向选择

在两个集合间加入或移出项目。

~~~json
{"title": "资料选择", "items": [{"name": "组件规范", "text": "18 个文件"}, {"name": "项目模板", "text": "6 个文件", "selected": true}, {"name": "插画资源", "text": "24 个文件"}, {"name": "共享图标", "text": "62 个文件"}]}
~~~

## fy-priority · 优先顺序

逐项调整顺序，首尾按钮自动禁用。

~~~json
{"title": "检索优先级", "items": [{"name": "当前项目", "text": "优先检索工作目录"}, {"name": "团队资料", "text": "共享知识库"}, {"name": "个人收藏", "text": "已保存的文档"}]}
~~~

## fy-compare · 行级差异

传入已标注的差异行，按类型着色并统计。

~~~json
{"title": "版本对比", "caption": "v1.3 → v1.4", "items": [{"type": "same", "text": "布局设置"}, {"type": "del", "text": "卡片圆角  12 px"}, {"type": "add", "text": "卡片圆角  18 px"}, {"type": "same", "text": "行间距    12 px"}, {"type": "add", "text": "触控区域  44 px"}, {"type": "same", "text": "外观      跟随系统"}]}
~~~

## fy-review · 建议审核

逐项采纳或忽略，在已处理列表中撤销。

~~~json
{"title": "整理建议", "items": [{"name": "合并相似标签", "text": "将「设计稿」归入「设计」"}, {"name": "补充项目说明", "text": "从最近的评审中提取摘要"}, {"name": "归档旧版原型", "text": "保留最后一个发布版本", "status": "skip"}]}
~~~

## fy-profiles · 方案切换

从一组预设中选择一个，向外发送变更事件。

~~~json
{"title": "工作方案", "active": 0, "items": [{"name": "日常", "text": "全部消息 · 标准布局"}, {"name": "专注", "text": "仅重要提醒 · 隐藏侧栏"}, {"name": "演示", "text": "暂停通知 · 放大文字"}]}
~~~

## fy-snapshots · 版本历史

查看变更摘要并选择版本，由宿主应用处理恢复。

~~~json
{"title": "历史版本", "active": 0, "items": [{"name": "今天 10:36", "text": "手动保存 · 1.4 MB", "detail": "优化面板与筛选器。"}, {"name": "昨天 18:20", "text": "自动保存 · 1.3 MB", "detail": "更新团队资料与图标。"}, {"name": "周一 09:00", "text": "初始版本 · 1.1 MB", "detail": "建立初始项目结构。"}]}
~~~

