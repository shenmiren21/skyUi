# 管理界面组件

复制 console.js 到页面同级目录，使用浏览器原生自定义元素。样式封装在 Shadow DOM 中。用 CSS 变量 --fy-accent 调整蓝色强调色。组件根据容器宽度排版。

~~~html
<script src="./console.js" defer></script>
<fy-catalog id="catalog"></fy-catalog>
<script>
customElements.whenDefined('fy-catalog').then(() => {
  const el = document.querySelector('#catalog')
  el.data = { items: [
    {name:'文档索引',type:'工具',source:'社区',desc:'查找工作区文档',users:3200,likes:123},
    {name:'翻译',type:'助手',source:'内置',desc:'双语对照',users:1700,likes:42}
  ] }
  el.addEventListener('panel-change', e => console.log(e.detail.key))
})
</script>
~~~

推荐、排行榜和扩展目录共用上述输入格式。每个实例独立维护演示状态。可在首次挂载时加上 variant="1" 查看第二种状态。事件 detail 包含 component、key 和 state，表单状态仅供模拟，请勿填入真实凭据。图表和记录采用样例数据。安装、重启、隐私处理与保存均不连接系统或后端。原生应用可参考布局和设计变量，直接运行需要 WebView 或浏览器。

|元素|组件|默认|变体|交互|
|---|---|---|---|---|
| fy-feature | 推荐卡片 | 推荐一 | 推荐二 | 展示简介、指标和本地安装状态。 |
| fy-ranking | 排行列表 | 使用量 | 收藏数 | 按不同指标排序，支持切换安装状态。 |
| fy-catalog | 扩展目录 | 发现 | 内置 | 按类别、来源和热度过滤。安装仅更新本地状态。 |
| fy-privacy | 脱敏概览 | 7 天 | 30 天 | 汇总卡、微型柱图与处理路径。 |
| fy-walkthrough | 分步演示 | 开始 | 结束 | 播放、暂停、拖动和跳转到指定步骤。 |
| fy-audit | 脱敏记录 | 按请求 | 按值 | 筛选来源、搜索字段并展开记录。 |
| fy-trend | 额度趋势 | 已用 | 剩余 | 三条阶梯线，虚线表示演示预测。 |
| fy-gateway | 网关状态 | 本机 | 共享 | 切换示例范围与地址，演示状态更新。 |
| fy-models | 模型目录 | 全部 | 对话 | 分类检索、能力标签和启用开关。 |
| fy-pages | 条数菜单 | 20 条 | 10 条 | 带勾选状态的单选菜单。 |
| fy-calls | 调用记录 | 20 条 | 10 条 | 更改每批条数、加载更多及展开详情。 |
| fy-trace | 路由决策 | 主通道 | 备用 | 切换示例路径和响应时间。 |
| fy-context | 上下文分布 | 面积 | 列表 | 按占用量着色并查看细分比例。 |
| fy-providers | 服务商选择 | 全部 | 已选 | 分组搜索、自定义名称与单选。 |
| fy-endpoint | 接入表单 | 基础 | 高级 | 分组表单、参数预设和动态字段。 |
| fy-windowbar | 桌面导航 | 助手 | 会话 | 分段导航、搜索和置顶状态。 |
| fy-agentsheet | 助手管理行 | 本机 | 其他设备 | 展开行内配置并修改分档模型。 |
