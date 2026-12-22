# 额度、用量、路由和偏好组件

直接打开 examples/insights.html 查看组合示例。只复用组件时复制 insights.js 到项目即可，无外部依赖。每个标签独立维护本地状态，不连接模型、不修改系统。账号与路径都是示例值。

```html
<script src="./insights.js"></script>
<fy-quota id="quota"></fy-quota>
<fy-accounts id="accounts"></fy-accounts>
<fy-rules id="rules"></fy-rules>
<fy-metrics></fy-metrics>
<fy-usage></fy-usage>
<fy-heatmap></fy-heatmap>
<fy-routes></fy-routes>
<fy-preferences></fy-preferences>
<script>
document.getElementById('quota').data = {
  title:'团队额度',used:[23,42,73],balance:20.50,reset:'周五 18:00'
}
document.getElementById('accounts').data = {
  accounts:[['工作区 A',24,8],['工作区 B',18,12]]
}
document.getElementById('rules').addEventListener('fy-change',e=>{
  console.log(e.detail.state.rules)
})
</script>
```

## 数据与状态

设置元素的 data 属性对象后重新绘制。自定义标签内使用 Shadow DOM。需要持久化时在宿主监听 fy-change，读取 detail.key 和 detail.state。variant 属性取 0 或 1，在创建时指定。

| 标签 | 数据与含义 | variant 为 1 |
|---|---|---|
| fy-quota | title、used 三个百分数、balance 美元余额、reset 显示字符串。折线为静态视觉示例 | 预警 |
| fy-accounts | accounts 每项为账号名、5 小时和 7 天百分数，等权平均 | 收起 |
| fy-rules | 5 个开关。关闭积分后禁用最后两项 | 全关 |
| fy-metrics | records、cache，分时段统计 | 近 7 天 |
| fy-usage | 同上。点击图例筛选，柱形提示为可见系列的合计，摘要为所选时段总计 | 近 7 天 |
| fy-heatmap | records，同一时间基准下近 26 周。独立于柱图时间筛选 | 按请求着色 |
| fy-routes | routes 每项是来源、目标、模型、时间文本、Token、耗时秒数、输出速率 | 选中第二条 |
| fy-preferences | groups 每项为分类名和字段数组。字段是 [标题,选项数组,默认下标,说明]，带说明时为下拉。只读项用 [标题,文本] | 常规 |

## 时间序列

演示以 2026-07-06 周一为 day 0，day 169 为 2026-12-22。今天取传入记录的最大 day。全部为 170 天窗口，每 10 天合并一柱。cache 为外部提供的显示值。接入生产数据请替换时间基准及缓存统计逻辑。provider 和 model 是 0、1、2 三个分类的索引。tokens、requests 和 cost 使用非负数值。将同一份对象赋给三个组件可共用一套数据。

```js
const sample = {
  cache:'92%',
  records:[
    {day:169,hour:9,tokens:12600,requests:3,cost:0.02,provider:0,model:2},
    {day:169,hour:11,tokens:9100,requests:2,cost:0.01,provider:1,model:0}
  ]
}
document.querySelectorAll('fy-usage,fy-metrics,fy-heatmap').forEach(el=>el.data=sample)
```

## 视觉规范

卡片圆角 15 px，正文 13 px，辅助文字 12 px，图表绿色通过 --fy-chart 覆盖，开关通过 --fy-accent 覆盖。窄容器采用两列指标。热力图和图表支持悬停、触摸与键盘聚焦。

## 维护

新组件源文件为 insights.js。组合页模板为 insights.template.html。更新后执行 python build.py，生成 index.html 与 examples/insights.html。
