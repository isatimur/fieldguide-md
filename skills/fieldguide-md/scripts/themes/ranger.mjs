// Ranger: a trail app on paper. Rounded cards on pale mist, a deep spruce and lime accent,
// flat bold drawings, pill month bars. Bricolage Grotesque over Instrument Sans.

const INK = '#10241c';
const SPRUCE = '#12382b';
const LIME = '#c9f26b';
const MIST = '#e8eee4';
const MUTED = '#5b6d63';

export default {
  id: 'ranger',
  label: 'Ranger app',
  mood: 'Trail-app cards: rounded panels, flat colour drawings, pill month bars, spruce and lime.',
  fonts: ['Bricolage+Grotesque:opsz,wght@12..96,400..800', 'Instrument+Sans:wght@400..700'],
  palette: ['#e4572e', '#2e86ab', '#f2a900', '#1f9d8a', '#8a5bd6', '#e5668f', '#5f9e3c', '#3b4a5a'],
  labels: { marks: 'Spot it', season: 'When to see it', size: 'Size', alike: 'Often mixed up with' },
  css: `
.theme-ranger{--fs:7.8pt;background:${MIST};color:${INK};font-family:"Instrument Sans","Segoe UI",system-ui,"Noto Sans JP","Hiragino Sans","Yu Gothic",sans-serif}
.theme-ranger .eh{display:grid;gap:calc(var(--k)*.6mm)}
.theme-ranger .eh-meta{display:flex;justify-content:space-between;align-items:center}
.theme-ranger .eh-no .rn{display:none}
.theme-ranger .eh-no .an{display:inline-block;background:${SPRUCE};color:${LIME};padding:.18em .75em;border-radius:99px;font-weight:700;font-size:.8em;letter-spacing:.04em}
.theme-ranger .chip{border-radius:99px;padding:.2em .85em;font-weight:700;font-size:.82em}
.theme-ranger .eh-name{font-family:"Bricolage Grotesque","Instrument Sans",sans-serif;font-weight:800;font-size:2.3em;line-height:1;letter-spacing:-.025em;margin-top:.1em}
.theme-ranger .eh-sci{color:${MUTED};font-size:1.04em}
.theme-ranger .eh-sci i{font-style:italic;font-weight:500}
.theme-ranger .eh-alt{margin-inline-start:.5em}
.theme-ranger .lb{display:block;font-size:.72em;text-transform:uppercase;letter-spacing:.1em;color:${MUTED};font-weight:700;margin-bottom:.45em}
.theme-ranger .hb .lb{display:inline;margin:0;margin-inline-end:.5em}
.theme-ranger .plate{border-radius:calc(var(--k)*3mm);background:radial-gradient(circle at 50% 62%,#fff 0,#fff 30%,color-mix(in srgb,var(--g) 20%,#ffffff) 100%);box-shadow:0 0 0 calc(var(--k)*.25mm) rgba(16,36,28,.1)}
.theme-ranger .plate>svg{inset:5%;width:90%;height:90%}
.theme-ranger .plate>img{border-radius:calc(var(--k)*3mm)}
.theme-ranger .ph-note{color:${MUTED};font-weight:600;font-size:.82em}
.theme-ranger .pl *{fill:none;stroke:rgba(16,36,28,.82);stroke-width:.65;stroke-linejoin:round;stroke-linecap:round}
.theme-ranger .pl .s1{fill:var(--t1)}
.theme-ranger .pl .s2{fill:var(--t2)}
.theme-ranger .pl .s3{fill:#f6f0df}
.theme-ranger .pl .s4{fill:#2b3a33}
.theme-ranger .pl .ln{stroke:rgba(16,36,28,.5);stroke-width:.45}
.theme-ranger .pl .lg{stroke:#2b3a33;stroke-width:1.9}
.theme-ranger .pl .fr{stroke:var(--t2);stroke-width:2.2}
.theme-ranger .pl .fs{stroke:var(--t1);stroke-width:2.2}
.theme-ranger .pl .hl{fill:#fff;fill-opacity:.32;stroke:none}
.theme-ranger .pl .sh{fill:#000;fill-opacity:.16;stroke:none}
.theme-ranger .pl .gd{fill:rgba(16,36,28,.14);stroke:none}
.theme-ranger .pl .ph{stroke:#9aaa9f;stroke-dasharray:2 2;stroke-width:.8}
.theme-ranger .pl .mk circle{fill:${SPRUCE};stroke:#fff;stroke-width:1.1}
.theme-ranger .pl .mk text{fill:${LIME};stroke:none;font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:6.8px}
.theme-ranger .marks{background:#fff;border-radius:calc(var(--k)*3mm);padding:calc(var(--k)*2.4mm) calc(var(--k)*2.4mm) calc(var(--k)*2.6mm)}
.theme-ranger .marks .n{background:${SPRUCE};color:${LIME};border-radius:50%;font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:.84em}
.theme-ranger .marks li{font-weight:500}
.theme-ranger .sn,.theme-ranger .sz{background:#fff;border-radius:calc(var(--k)*3mm);padding:calc(var(--k)*2.2mm) calc(var(--k)*2.4mm) calc(var(--k)*2.4mm);align-self:stretch}
.theme-ranger .sn-label{font-size:.82em;font-weight:600;color:${MUTED};margin-bottom:.15em}
.theme-ranger .sn-bar{gap:calc(var(--k)*.55mm)}
.theme-ranger .sn-bar i{background:#e7ece4;color:#7d8c83;border-radius:99px;font-weight:600;font-size:.7em;line-height:2.1}
.theme-ranger .sn-bar i.on{background:var(--g);color:var(--gi)}
.theme-ranger .rl-axis{stroke:#9fb0a5;stroke-width:.6;fill:none}
.theme-ranger .rl-sub{stroke:#c2cdc6;stroke-width:.4;fill:none}
.theme-ranger .rl-bar{fill:var(--g);stroke:none}
.theme-ranger .rl-cap{stroke:${INK};stroke-width:.7}
.theme-ranger .rl-txt{fill:${MUTED};font-size:5.2px;font-weight:600}
.theme-ranger .sz-cap{font-weight:700;margin-top:.15em}
.theme-ranger .al{background:#fff;border-radius:calc(var(--k)*3mm);padding:calc(var(--k)*2.2mm) calc(var(--k)*2.6mm)}
.theme-ranger .al b{font-weight:700}
.theme-ranger .al .pg{background:${LIME};color:${SPRUCE};border-radius:99px;padding:.04em .55em;font-weight:700;font-size:.82em;white-space:nowrap}
.theme-ranger .al-tell{color:${MUTED}}
.theme-ranger .caution{background:#ffd25a;border-radius:calc(var(--k)*2.4mm);padding:.55em .9em;font-weight:600}
.theme-ranger .tab{box-shadow:inset 0 0 0 calc(var(--k)*.3mm) rgba(255,255,255,.28)}
.theme-ranger .tabs-right .tab{border-radius:calc(var(--k)*1.8mm) 0 0 calc(var(--k)*1.8mm)}
.theme-ranger .tabs-left .tab{border-radius:0 calc(var(--k)*1.8mm) calc(var(--k)*1.8mm) 0}
.theme-ranger .tab span{font-family:"Bricolage Grotesque",sans-serif;font-weight:700;letter-spacing:.03em}
.theme-ranger .pf-notice{color:#8a5a00;font-weight:600;font-size:.92em}
.theme-ranger .pf-no{background:${SPRUCE};color:${LIME};border-radius:99px;padding:.12em .7em;font-weight:700}
.theme-ranger .pg-title{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:1.9em;line-height:1;letter-spacing:-.02em}
.theme-ranger .ix-n{font-size:.45em;color:${MUTED};letter-spacing:0}
.theme-ranger .ht-intro{background:#fff;border-radius:calc(var(--k)*3mm);padding:calc(var(--k)*2.4mm);font-weight:500}
.theme-ranger .ht-intro p+p{margin-top:.5em}
.theme-ranger .lg{background:#fff;border-radius:calc(var(--k)*3mm);padding:calc(var(--k)*2mm) calc(var(--k)*2.6mm)}
.theme-ranger .lg-demo .sn-bar i{font-size:.62em}
.theme-ranger .tab-demo{border-radius:99px}
.theme-ranger .grp-list li{background:#fff;border-radius:99px;padding:.3em .5em .3em .35em}
.theme-ranger .grp-list .gn{color:${MUTED}}
.theme-ranger .grp-list .pr{font-weight:700;margin-inline-end:.5em}
.theme-ranger .notice{background:#ffd25a;border-radius:calc(var(--k)*3mm);padding:calc(var(--k)*2.4mm);margin-top:auto}
.theme-ranger .notice h3{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:1.1em;margin-bottom:.2em}
.theme-ranger .ix-list{gap:calc(var(--k)*1.2mm)}
.theme-ranger .ix-list li{background:#fff;border-radius:99px;padding:.22em .8em}
.theme-ranger .ix-name{font-weight:700}
.theme-ranger .ix-sci,.theme-ranger .ix-see{color:${MUTED};font-size:.9em}
.theme-ranger .ix-pg{font-weight:700}
.theme-ranger .ix-lead{opacity:.35}
.theme-ranger.pg-cover{background:${SPRUCE};color:#fff}
.theme-ranger .cv{gap:calc(var(--k)*3mm)}
.theme-ranger .cv-ed{color:${LIME};font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:.85em;min-height:1.2em}
.theme-ranger .cv-art{flex:1 1 0;background:radial-gradient(circle at 50% 60%,#ffffff,#d7e8cf);border-radius:calc(var(--k)*4mm)}
.theme-ranger .cv-title{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:2.9em;line-height:.96;letter-spacing:-.03em;color:${LIME}}
.theme-ranger .cv-sub{font-size:1.2em;margin-top:.45em;color:#e7f0e3}
.theme-ranger .cv-meta{margin-top:.9em;font-weight:700;font-size:.85em;letter-spacing:.06em;color:#9bc8b0;text-transform:uppercase}
.theme-ranger.pg-cover .plate{box-shadow:none}
`,
};
