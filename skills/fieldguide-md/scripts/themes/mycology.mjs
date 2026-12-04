// Mycology: a specimen cabinet at night. Near-black green pages, glowing drawings with spore-print
// rings, serif names over monospace labels, neon tabs. Built for guides where a mistake is costly,
// so the caution box and the foot notice are loud.

const BG = '#0b100d';
const TX = '#dde6da';
const DIM = '#8d9d93';
const GLOW = '#7ff0c4';
const AMBER = '#f2b84b';
const ALERT = '#ff6b5b';
const MONO = '"IBM Plex Mono","SF Mono",Menlo,Consolas,"Noto Sans Mono CJK JP",monospace';

export default {
  id: 'mycology',
  label: 'Mycology night',
  mood: 'A specimen cabinet at night: dark pages, glowing drawings, spore-print rings, loud safety notes.',
  fonts: ['Spectral:ital,wght@0,300;0,500;1,300;1,500', 'IBM+Plex+Mono:wght@400;500'],
  palette: ['#7ff0c4', '#f2b84b', '#ff7ab6', '#7ab8ff', '#c39bff', '#ff9a5a', '#d4f26a', '#5de6e6'],
  labels: { alike: 'Easily confused with', caution: 'Danger' },
  css: `
.theme-mycology{--fs:7.9pt;background:radial-gradient(120% 70% at 50% 0%,#17231c 0,${BG} 68%);color:${TX};font-family:"Spectral","Iowan Old Style",Georgia,"Noto Serif JP","Hiragino Mincho ProN",serif}
.theme-mycology .eh{display:grid;gap:calc(var(--k)*.8mm)}
.theme-mycology .eh-meta{display:flex;justify-content:space-between;align-items:center;font-family:${MONO};font-size:.78em;letter-spacing:.1em;text-transform:uppercase;color:${DIM}}
.theme-mycology .eh-no .rn{display:none}
.theme-mycology .chip{background:none;color:var(--g);border:calc(var(--k)*.25mm) solid var(--g);padding:.12em .7em;border-radius:99px;box-shadow:0 0 calc(var(--k)*1.2mm) color-mix(in srgb,var(--g) 40%,transparent)}
.theme-mycology .eh-name{font-weight:500;font-size:2.15em;line-height:1.02;letter-spacing:.005em;color:#f3f8f0;text-shadow:0 0 .55em rgba(127,240,196,.3)}
.theme-mycology .eh-sci{font-family:${MONO};font-size:.9em;color:${GLOW}}
.theme-mycology .eh-sci i{font-style:normal}
.theme-mycology .eh-alt{color:${DIM};margin-inline-start:.5em;font-family:"Spectral",serif}
.theme-mycology .lb{display:block;font-family:${MONO};font-weight:500;font-size:.72em;text-transform:uppercase;letter-spacing:.16em;color:${DIM};margin-bottom:.45em}
.theme-mycology .hb .lb{display:inline;margin:0;margin-inline-end:.6em}
.theme-mycology .plate{background:radial-gradient(circle at 50% 58%,#1d2d24,#0e1612 72%);border:calc(var(--k)*.22mm) solid rgba(127,240,196,.32);border-radius:calc(var(--k)*1.4mm);overflow:hidden}
.theme-mycology .plate::before{content:"";position:absolute;inset:0;background:repeating-radial-gradient(circle at 50% 58%,transparent 0 calc(var(--k)*3.2mm),rgba(127,240,196,.075) calc(var(--k)*3.2mm) calc(var(--k)*3.45mm))}
.theme-mycology .plate>svg{inset:5%;width:90%;height:90%;filter:drop-shadow(0 0 calc(var(--k)*.9mm) rgba(127,240,196,.3))}
.theme-mycology .ph-note{font-family:${MONO};color:${DIM};font-size:.8em}
.theme-mycology .pl *{fill:none;stroke:rgba(214,240,226,.78);stroke-width:.5;stroke-linejoin:round;stroke-linecap:round}
.theme-mycology .pl .s1{fill:var(--t1)}
.theme-mycology .pl .s2{fill:var(--t2)}
.theme-mycology .pl .s3{fill:#d8d1bb}
.theme-mycology .pl .s4{fill:#0a120e}
.theme-mycology .pl .ln{stroke:rgba(6,14,10,.6);stroke-width:.42}
.theme-mycology .pl .lg{stroke:rgba(214,240,226,.8);stroke-width:1.5}
.theme-mycology .pl .fr{stroke:var(--t2);stroke-width:1.8}
.theme-mycology .pl .fs{stroke:var(--t1);stroke-width:1.9}
.theme-mycology .pl .hl{fill:#fff;fill-opacity:.2;stroke:none}
.theme-mycology .pl .sh{fill:#000;fill-opacity:.3;stroke:none}
.theme-mycology .pl .gd{fill:${GLOW};fill-opacity:.1;stroke:none}
.theme-mycology .pl .ph{stroke:rgba(127,240,196,.4);stroke-dasharray:2 2}
.theme-mycology .pl .mk circle{fill:#07100c;stroke:${GLOW};stroke-width:.9}
.theme-mycology .pl .mk text{fill:${GLOW};stroke:none;font-family:${MONO};font-weight:500;font-size:6.2px}
.theme-mycology .marks li{line-height:1.25}
.theme-mycology .marks .n{font-family:${MONO};font-weight:500;font-size:.72em;color:${GLOW};border:calc(var(--k)*.25mm) solid ${GLOW};border-radius:50%;box-shadow:0 0 calc(var(--k)*1mm) rgba(127,240,196,.35)}
.theme-mycology .sn-label{font-family:${MONO};font-size:.72em;color:${DIM};letter-spacing:.06em}
.theme-mycology .sn-bar{gap:calc(var(--k)*.45mm)}
.theme-mycology .sn-bar i{background:#16211b;color:#5f7168;font-family:${MONO};font-size:.7em;line-height:2;border-radius:calc(var(--k)*.5mm)}
.theme-mycology .sn-bar i.on{background:var(--g);color:var(--gi);font-weight:500;box-shadow:0 0 calc(var(--k)*1.2mm) color-mix(in srgb,var(--g) 55%,transparent)}
.theme-mycology .rl-axis{stroke:#5f7168;stroke-width:.5;fill:none}
.theme-mycology .rl-sub{stroke:#3b4a42;stroke-width:.35;fill:none}
.theme-mycology .rl-bar{fill:var(--g);stroke:none;filter:drop-shadow(0 0 1.6px var(--g))}
.theme-mycology .rl-cap{stroke:${TX};stroke-width:.6}
.theme-mycology .rl-txt{fill:${DIM};font-family:${MONO};font-size:5px}
.theme-mycology .sz-cap{font-family:${MONO};font-size:.84em;color:${TX};margin-top:.2em}
.theme-mycology .al{border-inline-start:calc(var(--k)*.8mm) solid ${ALERT};padding:calc(var(--k)*1mm) 0 calc(var(--k)*1mm) calc(var(--k)*2.4mm);background:linear-gradient(90deg,rgba(255,107,91,.1),transparent 70%)}
.theme-mycology .al .lb{color:${ALERT}}
.theme-mycology .al b{font-weight:500;color:#fff}
.theme-mycology .al .pg{font-family:${MONO};font-size:.82em;color:${GLOW};white-space:nowrap}
.theme-mycology .al-tell{color:#b9c6bd}
.theme-mycology .caution{border:calc(var(--k)*.3mm) solid ${ALERT};background:rgba(255,107,91,.14);color:#ffd9d3;padding:.5em .8em;border-radius:calc(var(--k)*1mm)}
.theme-mycology .caution b{font-family:${MONO};text-transform:uppercase;letter-spacing:.14em;color:${ALERT};font-weight:500}
.theme-mycology .tab{box-shadow:0 0 calc(var(--k)*1.6mm) color-mix(in srgb,var(--g) 55%,transparent)}
.theme-mycology .tabs-right .tab{border-radius:calc(var(--k)*1.2mm) 0 0 calc(var(--k)*1.2mm)}
.theme-mycology .tabs-left .tab{border-radius:0 calc(var(--k)*1.2mm) calc(var(--k)*1.2mm) 0}
.theme-mycology .tab span{font-family:${MONO};font-weight:500;letter-spacing:.06em;font-size:.76em}
.theme-mycology .pf{font-family:${MONO};font-size:.7em}
.theme-mycology .pf-notice{color:${AMBER};letter-spacing:.02em}
.theme-mycology .pf-no{color:${DIM}}
.theme-mycology .pg-title{font-weight:300;font-style:italic;font-size:1.9em;line-height:1;color:#f3f8f0;text-shadow:0 0 .6em rgba(127,240,196,.3)}
.theme-mycology .ix-n{font-family:${MONO};font-size:.35em;font-style:normal;color:${DIM};letter-spacing:.1em}
.theme-mycology .ht-intro{color:#c3cfc6;font-size:1.02em;border-inline-start:calc(var(--k)*.4mm) solid ${GLOW};padding-inline-start:calc(var(--k)*2.2mm)}
.theme-mycology .ht-intro p+p{margin-top:.5em}
.theme-mycology .lg{padding:calc(var(--k)*1.6mm) 0;border-top:calc(var(--k)*.2mm) solid rgba(127,240,196,.2)}
.theme-mycology .lg p{color:#c3cfc6}
.theme-mycology .lg-demo .sn-bar i{font-size:.6em}
.theme-mycology .tab-demo{border-radius:calc(var(--k)*.8mm);box-shadow:0 0 calc(var(--k)*1.4mm) color-mix(in srgb,var(--g) 55%,transparent)}
.theme-mycology .grp-list .gn{color:${DIM};font-family:${MONO};font-size:.82em}
.theme-mycology .grp-list .pr{font-family:${MONO};font-size:.82em;color:${DIM}}
.theme-mycology .notice{border:calc(var(--k)*.4mm) solid ${AMBER};background:rgba(242,184,75,.1);padding:calc(var(--k)*2.2mm) calc(var(--k)*2.6mm);margin-top:auto;border-radius:calc(var(--k)*1.2mm)}
.theme-mycology .notice h3{font-family:${MONO};font-weight:500;text-transform:uppercase;letter-spacing:.16em;font-size:.82em;color:${AMBER};margin-bottom:.35em}
.theme-mycology .notice p{font-size:1.08em;color:#fff4dc}
.theme-mycology .ix-list{gap:calc(var(--k)*1.05mm)}
.theme-mycology .ix-name{font-size:1.04em;color:#f3f8f0}
.theme-mycology .ix-sci,.theme-mycology .ix-see{font-family:${MONO};font-style:normal;color:${DIM};font-size:.78em}
.theme-mycology .ix-pg{font-family:${MONO};font-size:.88em;color:${GLOW}}
.theme-mycology .dot{box-shadow:0 0 calc(var(--k)*1mm) var(--g)}
.theme-mycology.pg-cover{background:radial-gradient(90% 60% at 50% 38%,#1e3328 0,${BG} 72%)}
.theme-mycology .cv{align-items:center;text-align:center;gap:calc(var(--k)*3mm)}
.theme-mycology .cv-ed{font-family:${MONO};font-size:.8em;letter-spacing:.24em;text-transform:uppercase;color:${AMBER};min-height:1.2em}
.theme-mycology .cv-art{flex:1 1 0;width:100%;background:radial-gradient(circle at 50% 58%,#223a2d,#0d1511 72%)}
.theme-mycology .cv-title{font-weight:300;font-style:italic;font-size:2.75em;line-height:1;color:#f3f8f0;text-shadow:0 0 .5em rgba(127,240,196,.35)}
.theme-mycology .cv-sub{color:#b9c6bd;font-size:1.15em;margin-top:.45em}
.theme-mycology .cv-meta{font-family:${MONO};font-size:.72em;letter-spacing:.16em;text-transform:uppercase;color:${DIM};margin-top:.9em}
`,
};
