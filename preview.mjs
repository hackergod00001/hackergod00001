import { chromium } from 'playwright';
import fs from 'node:fs';
const dir = process.argv[2];
const css = (dark) => `
body{margin:0;background:${dark?'#0d1117':'#fff'};color:${dark?'#e6edf3':'#1f2328'};font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
main{width:830px;padding:32px;box-sizing:border-box;margin:0 auto}
a{color:${dark?'#4493f8':'#0969da'};text-decoration:none}
h1,h2{border-bottom:1px solid ${dark?'#3d444db3':'#d1d9e0b3'};padding-bottom:.3em;margin:24px 0 16px;font-weight:600}
h1{font-size:2em}h2{font-size:1.5em}
table{border-collapse:collapse;width:max-content;max-width:100%;margin-bottom:16px}
th,td{border:1px solid ${dark?'#3d444d':'#d1d9e0'};padding:6px 13px}
tr:nth-child(2n){background:${dark?'#151b23':'#f6f8fa'}}
pre{background:${dark?'#151b23':'#f6f8fa'};padding:16px;border-radius:6px;font:13.6px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;overflow:auto}
p{margin:0 0 16px}`;
const body = (dark) => `
<h1><a href="#"><img src="assets/name-${dark?'dark':'light'}.svg" width="100%" alt="Upmanyu Jha"></a></h1>
<p><strong>Senior AI/ML Engineer and Forward Deployed Engineer at Quantiphi, Mumbai.</strong><br>I build AI agents for banks, insurers and life-sciences teams, then try to break them before attackers do.</p>
<p><a href="#">upmanyujha.com</a> · <a href="#">LinkedIn</a> · <a href="#">Email</a> · <a href="#">X</a> · <a href="#">YouTube</a></p>
<h2>Production work</h2>
<table><tr><th align=right>Result</th><th align=left>Case file</th></tr>
<tr><td align=right><strong>$50K+</strong> saved per label</td><td><a href="#">Regulated localization agent</a>, life sciences, 30–40 markets</td></tr>
<tr><td align=right><strong>58.5%</strong> lower inference cost</td><td><a href="#">Agent observability and FinOps</a>, banking</td></tr>
<tr><td align=right><strong>500K+</strong> documents a month</td><td><a href="#">Regulated OCR</a>, insurance and banking</td></tr>
<tr><td align=right><strong>15+</strong> pipelines in production</td><td><a href="#">All ten case files</a></td></tr></table>
<h2>Builds</h2>
<table><tr><th align=right>Build</th><th align=left>What it does</th></tr>
<tr><td align=right><a href="#"><strong>Hybrid GraphRAG</strong></a></td><td>Answers multi-hop questions over SEC 10-K filings, 60% more accurately than vector-only RAG</td></tr>
<tr><td align=right><a href="#"><strong>Banking Assistant</strong></a></td><td>Runs LangGraph agents on 5 MCP servers and fails closed on any unverified transaction</td></tr>
<tr><td align=right><a href="#"><strong>Kisan-Setu</strong></a></td><td>Answers Indian farmers on WhatsApp in Hindi, Marathi and Tamil. Top 30, AI for Bharat 2026</td></tr>
<tr><td align=right><a href="#"><strong>iSee</strong></a></td><td>Warns you on macOS when someone reads your screen over your shoulder</td></tr></table>
<h2>Stack</h2>
<pre>${fs.readFileSync(dir+'/README.md','utf8').split('```text\n')[1].split('```')[0]}</pre>
<p><em>I once trained a reinforcement learning agent that learned doing nothing was optimal. Honestly? Respect.</em></p>
<p>Hiring for an AI/ML or FDE role? <a href="#">Read the resume</a> or <a href="#">book a 20-minute call</a>.</p>`;
const browser = await chromium.launch();
for (const dark of [false, true]) {
  for (const w of [830, 390]) {
    const f = `${dir}/preview-${dark?'dark':'light'}-${w}.html`;
    fs.writeFileSync(f, `<!doctype html><meta charset=utf-8><style>${css(dark)}main{width:${w}px}</style><main>${body(dark)}</main>`);
    const p = await browser.newPage({ viewport: { width: w + 40, height: 900 } });
    await p.goto('file://' + f);
    await p.screenshot({ path: `${dir}/shot-${dark?'dark':'light'}-${w}.png`, fullPage: true });
    await p.close();
  }
}
await browser.close();
console.log('ok');
