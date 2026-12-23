"""python build.py  # rebuild from tokens.json, no external packages"""
from pathlib import Path
import json,re
root=Path(__file__).resolve().parent
t=json.loads((root/'tokens.json').read_text())
def kebab(s):return re.sub(r'[A-Z]',lambda m:'-'+m[0].lower(),s)
def css(d,u):return ''.join(f'  --fy-{kebab(k)}:{v}{u};\n' for k,v in d.items())
out='.fy{\n'+css(t['color'],'')+css(t['size'],'px')+css(t['motion'],'ms').replace('--fy-sheet:', '--fy-sheet-duration:')+css(t['platform']['mobile'],'px')+'}\n'
for mode,d in t['platform'].items():out+=f'.fy[data-fy="{mode}"]{{\n'+css(d,'px')+'}\n'
(root/'ferry.css').write_text(out+(root/'components.css').read_text())
for swift in [True,False]:
 out='import SwiftUI\nenum Ferry {\n' if swift else 'import androidx.compose.ui.graphics.Color\nimport androidx.compose.ui.unit.dp\nimport androidx.compose.ui.unit.sp\nobject Ferry {\n'
 for k,v in t['color'].items():
  rgb=[int(v[i:i+2],16) for i in (1,3,5)]
  out+=(f'    static let {k} = Color(red: {rgb[0]}.0/255, green: {rgb[1]}.0/255, blue: {rgb[2]}.0/255)\n' if swift else f'    val {k} = Color(0xFF{v[1:]})\n')
 for k,v in {**t['size'],**t['platform']['mobile']}.items():
  out+=f'    static let {k}: CGFloat = {v}\n' if swift else f'    val {k} = {v}.'+('sp' if k.endswith('Font') or k in ['font','caption'] else 'dp')+'\n'
 for k,v in t['motion'].items():
  out+=f'    static let {k}Ms = {v}\n' if swift else f'    const val {k}Ms = {v}\n'
 (root/'native'/('Ferry.swift' if swift else 'Ferry.kt')).write_text(out+'}\n')
icons={p.stem:p.read_text() for p in sorted((root/'icons').glob('*.svg'))}
page=(root/'preview.template.html').read_text().replace('_FLOAT_', (root/'floating.js').read_text()).replace('_FORM_', (root/'model-form.js').read_text()).replace('_DETAIL_', (root/'context-detail.js').read_text()).replace('_WORKFLOW_', (root/'workflow.js').read_text()).replace('_CONSOLE_', (root/'console.js').read_text()).replace('_INSIGHTS_', (root/'insights.js').read_text()).replace('_AGENT_',(root/'agent-panel.js').read_text()).replace('_DEVICE_', (root/'device.js').read_text()).replace('_CSS_',(root/'ferry.css').read_text()).replace('_TOKENS_',json.dumps(t)).replace('_ICONS_',json.dumps(icons))
(root/'index.html').write_text(page)
(root/'examples/insights.html').write_text((root/'insights.template.html').read_text().replace('_INSIGHTS_',(root/'insights.js').read_text()))

(root/'examples/console.html').write_text((root/'console.template.html').read_text().replace('_CONSOLE_',(root/'console.js').read_text()))

(root/'examples/workflow.html').write_text((root/'workflow.template.html').read_text().replace('_WORKFLOW_', (root/'workflow.js').read_text()))
