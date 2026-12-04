// Detective: a kids' nature case file. Sunshine yellow pages, navy outlines, sticker cards
// with hard shadows, red clue badges, chunky month blocks, caution-tape cover.

const NAVY = '#17214d';
const SUN = '#ffd93b';
const RED = '#ef476f';

export default {
  id: 'detective',
  label: 'Nature detective',
  mood: 'A kids case file: sunshine yellow, navy outlines, sticker cards, red clue badges.',
  fonts: ['Fredoka:wght@400..700', 'M+PLUS+Rounded+1c:wght@500;800'],
  palette: ['#ef476f', '#06b58a', '#118ab2', '#ff8c1a', '#8a45e8', '#1cb5c8', '#e84a1f', '#3a76f0'],
  labels: { no: 'Case', marks: 'Clues', season: 'When to look', size: 'How big?', habitat: 'Where to look', alike: 'Do not get fooled by', index: 'Case index', howto: 'How to be a detective', caution: 'Careful!', species: 'cases', plate: 'File' },
  css: `
.theme-detective{--fs:8.1pt;background:${SUN};background-image:radial-gradient(rgba(23,33,77,.09) calc(var(--k)*.45mm),transparent calc(var(--k)*.5mm));background-size:calc(var(--k)*4mm) calc(var(--k)*4mm);color:${NAVY};font-family:"Fredoka","M PLUS Rounded 1c","Hiragino Maru Gothic ProN","Yu Gothic",system-ui,sans-serif;font-weight:500}
.theme-detective .eh{display:grid;gap:calc(var(--k)*1.2mm);justify-items:start}
.theme-detective .eh-meta{display:flex;width:100%;justify-content:space-between;align-items:center}
.theme-detective .eh-no .rn{display:none}
.theme-detective .eh-no .an{display:inline-block;border:calc(var(--k)*.4mm) dashed ${RED};color:${RED};background:rgba(255,255,255,.55);border-radius:calc(var(--k)*1mm);padding:.12em .6em;font-weight:700;text-transform:uppercase;letter-spacing:.06em;font-size:.82em;transform:rotate(-3deg)}
.theme-detective .chip{border:calc(var(--k)*.4mm) solid ${NAVY};border-radius:99px;padding:.1em .8em;font-weight:700;box-shadow:calc(var(--k)*.35mm) calc(var(--k)*.35mm) 0 ${NAVY};font-size:.9em}
.theme-detective .eh-name{display:inline-block;background:#fff;border:calc(var(--k)*.5mm) solid ${NAVY};border-radius:calc(var(--k)*2.2mm);padding:.06em .42em .1em;box-shadow:calc(var(--k)*.8mm) calc(var(--k)*.8mm) 0 ${NAVY};font-weight:700;font-size:2.15em;line-height:1.05;transform:rotate(-1.2deg);margin-inline-start:.08em}
.theme-detective .eh-sci{font-weight:600;font-size:1.05em;margin-top:.15em}
.theme-detective .eh-sci i{font-style:italic;background:rgba(255,255,255,.6);padding:0 .35em;border-radius:.4em}
.theme-detective .eh-alt{margin-inline-start:.4em}
.theme-detective .lb{display:block;font-weight:700;font-size:.9em;letter-spacing:.04em;text-transform:uppercase;margin-bottom:.35em}
.theme-detective .hb{background:rgba(255,255,255,.65);border-radius:calc(var(--k)*1.4mm);padding:.35em .7em}
.theme-detective .hb .lb{display:inline;margin:0;margin-inline-end:.4em;color:${RED}}
.theme-detective .plate{background-color:#fff;background-image:linear-gradient(rgba(17,138,178,.22) calc(var(--k)*.22mm),transparent calc(var(--k)*.22mm)),linear-gradient(90deg,rgba(17,138,178,.22) calc(var(--k)*.22mm),transparent calc(var(--k)*.22mm));background-size:calc(var(--k)*4mm) calc(var(--k)*4mm);border:calc(var(--k)*.55mm) solid ${NAVY};border-radius:calc(var(--k)*3mm);box-shadow:calc(var(--k)*1mm) calc(var(--k)*1mm) 0 ${NAVY}}
.theme-detective .plate>svg{inset:5%;width:90%;height:90%}
.theme-detective .plate>img{border-radius:calc(var(--k)*2.6mm)}
.theme-detective .ph-note{font-weight:700;color:${NAVY}}
.theme-detective .pl *{fill:none;stroke:${NAVY};stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}
.theme-detective .pl .s1{fill:var(--t1)}
.theme-detective .pl .s2{fill:var(--t2)}
.theme-detective .pl .s3{fill:#fffdf0}
.theme-detective .pl .s4{fill:#3a4580}
.theme-detective .pl .ln{stroke-width:.75}
.theme-detective .pl .lg{stroke-width:2.6}
.theme-detective .pl .fr{stroke:var(--t2);stroke-width:3.2}
.theme-detective .pl .fs{stroke:var(--t1);stroke-width:3.2}
.theme-detective .pl .hl{fill:#fff;fill-opacity:.5;stroke:none}
.theme-detective .pl .sh{fill:${NAVY};fill-opacity:.2;stroke:none}
.theme-detective .pl .gd{fill:${NAVY};fill-opacity:.16;stroke:none}
.theme-detective .pl .ph{stroke-dasharray:3 3}
.theme-detective .pl .mk circle{fill:${RED};stroke:${NAVY};stroke-width:1.4}
.theme-detective .pl .mk text{fill:#fff;stroke:none;font-family:"Fredoka",sans-serif;font-weight:700;font-size:7.4px}
.theme-detective .marks{background:#fff;border:calc(var(--k)*.5mm) solid ${NAVY};border-radius:calc(var(--k)*3mm);padding:calc(var(--k)*2mm) calc(var(--k)*2.4mm) calc(var(--k)*2.4mm);box-shadow:calc(var(--k)*.9mm) calc(var(--k)*.9mm) 0 ${NAVY}}
.theme-detective .marks .n{background:${RED};color:#fff;border:calc(var(--k)*.35mm) solid ${NAVY};border-radius:50%;font-weight:700;font-size:.85em}
.theme-detective .sn,.theme-detective .sz{background:#fff;border:calc(var(--k)*.5mm) solid ${NAVY};border-radius:calc(var(--k)*3mm);padding:calc(var(--k)*1.8mm) calc(var(--k)*2.2mm) calc(var(--k)*2mm);box-shadow:calc(var(--k)*.8mm) calc(var(--k)*.8mm) 0 ${NAVY};align-self:stretch}
.theme-detective .sn-label{font-weight:600;font-size:.82em}
.theme-detective .sn-bar{gap:calc(var(--k)*.45mm)}
.theme-detective .sn-bar i{background:#f1f1f6;border:calc(var(--k)*.3mm) solid rgba(23,33,77,.3);border-radius:calc(var(--k)*.9mm);font-weight:700;font-size:.72em;line-height:2;color:rgba(23,33,77,.55)}
.theme-detective .sn-bar i.on{background:var(--g);color:var(--gi);border-color:${NAVY};box-shadow:calc(var(--k)*.3mm) calc(var(--k)*.3mm) 0 ${NAVY}}
.theme-detective .rl-axis{stroke:${NAVY};stroke-width:1;fill:none}
.theme-detective .rl-sub{stroke:${NAVY};stroke-width:.6;fill:none}
.theme-detective .rl-bar{fill:var(--g);stroke:${NAVY};stroke-width:1.2}
.theme-detective .rl-cap{stroke:${NAVY};stroke-width:1.2}
.theme-detective .rl-txt{fill:${NAVY};font-weight:700;font-size:5.6px}
.theme-detective .sz-cap{font-weight:700;text-align:center}
.theme-detective .al{background:#fff;border:calc(var(--k)*.5mm) dashed ${RED};border-radius:calc(var(--k)*3mm);padding:calc(var(--k)*1.8mm) calc(var(--k)*2.4mm)}
.theme-detective .al .lb{color:${RED}}
.theme-detective .al b{font-weight:700}
.theme-detective .al .pg{background:${NAVY};color:#fff;border-radius:99px;padding:.02em .55em;font-size:.82em;white-space:nowrap}
.theme-detective .caution{background:${RED};color:#fff;border:calc(var(--k)*.5mm) solid ${NAVY};border-radius:calc(var(--k)*2mm);padding:.4em .8em;font-weight:600;box-shadow:calc(var(--k)*.8mm) calc(var(--k)*.8mm) 0 ${NAVY}}
.theme-detective .caution b{text-transform:uppercase;letter-spacing:.05em}
.theme-detective .tab{border:calc(var(--k)*.45mm) solid ${NAVY};box-sizing:border-box}
.theme-detective .tabs-right .tab{border-inline-end:0;border-radius:calc(var(--k)*2mm) 0 0 calc(var(--k)*2mm)}
.theme-detective .tabs-left .tab{border-inline-start:0;border-radius:0 calc(var(--k)*2mm) calc(var(--k)*2mm) 0}
.theme-detective .tab span{font-weight:700;letter-spacing:.04em}
.theme-detective .pf{font-weight:600}
.theme-detective .pf-notice{background:#fff;border:calc(var(--k)*.3mm) solid ${NAVY};border-radius:99px;padding:.05em .7em;font-size:.95em}
.theme-detective .pf-no{background:${NAVY};color:${SUN};border-radius:99px;padding:.1em .7em;font-weight:700}
.theme-detective .pg-title{font-weight:700;font-size:1.9em;line-height:1.02;display:inline-block;align-self:flex-start;background:#fff;border:calc(var(--k)*.5mm) solid ${NAVY};border-radius:calc(var(--k)*2.2mm);padding:.1em .45em;box-shadow:calc(var(--k)*.8mm) calc(var(--k)*.8mm) 0 ${NAVY};transform:rotate(-1deg)}
.theme-detective .ix-n{font-size:.5em}
.theme-detective .ht-intro{background:#fff;border:calc(var(--k)*.4mm) solid ${NAVY};border-radius:calc(var(--k)*2.4mm);padding:calc(var(--k)*2mm)}
.theme-detective .ht-intro p+p{margin-top:.5em}
.theme-detective .lg{background:#fff;border:calc(var(--k)*.45mm) solid ${NAVY};border-radius:calc(var(--k)*2.4mm);padding:calc(var(--k)*1.8mm) calc(var(--k)*2.4mm)}
.theme-detective .lg-demo .sn-bar i{font-size:.62em}
.theme-detective .tab-demo{border:calc(var(--k)*.4mm) solid ${NAVY};border-radius:99px}
.theme-detective .grp-list li{background:#fff;border:calc(var(--k)*.35mm) solid ${NAVY};border-radius:99px;padding:.25em .5em .25em .3em}
.theme-detective .grp-list .pr{font-weight:700;margin-inline-end:.4em}
.theme-detective .notice{background:${RED};color:#fff;border:calc(var(--k)*.5mm) solid ${NAVY};border-radius:calc(var(--k)*2.6mm);padding:calc(var(--k)*2.2mm);margin-top:auto;box-shadow:calc(var(--k)*.8mm) calc(var(--k)*.8mm) 0 ${NAVY}}
.theme-detective .notice h3{text-transform:uppercase;letter-spacing:.06em;font-size:1em}
.theme-detective .ix-list{gap:calc(var(--k)*1.1mm)}
.theme-detective .ix-list li{background:#fff;border:calc(var(--k)*.3mm) solid ${NAVY};border-radius:calc(var(--k)*1.4mm);padding:.14em .6em}
.theme-detective .ix-name{font-weight:700}
.theme-detective .ix-sci,.theme-detective .ix-see{font-size:.88em;opacity:.8}
.theme-detective .ix-pg{font-weight:700}
.theme-detective.pg-cover{background-image:repeating-linear-gradient(-45deg,${NAVY} 0 calc(var(--k)*3mm),${SUN} calc(var(--k)*3mm) calc(var(--k)*6mm));background-size:100% calc(var(--k)*5.6mm);background-repeat:no-repeat;background-position:0 0}
.theme-detective.pg-cover::after{content:"";position:absolute;left:0;right:0;bottom:0;height:calc(var(--k)*5.6mm);background-image:repeating-linear-gradient(-45deg,${NAVY} 0 calc(var(--k)*3mm),${SUN} calc(var(--k)*3mm) calc(var(--k)*6mm))}
.theme-detective.pg-cover .pg-body{inset:calc(var(--k)*9mm) calc(var(--k)*7mm) calc(var(--k)*10mm)}
.theme-detective .cv{align-items:center;justify-content:center;text-align:center;gap:calc(var(--k)*3.4mm)}
.theme-detective .cv-ed{background:${NAVY};color:${SUN};border-radius:99px;padding:.1em .9em;font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:.9em}
.theme-detective .cv-ed:empty{display:none}
.theme-detective .cv-art{flex:0 0 auto;width:66%;aspect-ratio:1;border-radius:50%;border-width:calc(var(--k)*1.4mm);box-shadow:calc(var(--k)*1mm) calc(var(--k)*1mm) 0 ${NAVY};overflow:visible;margin:calc(var(--k)*1.5mm) 0}
.theme-detective .cv-art>svg{inset:11%;width:78%;height:78%}
.theme-detective .cv-art::after{content:"";position:absolute;right:-14%;bottom:-6%;width:24%;height:calc(var(--k)*4mm);background:${NAVY};border-radius:99px;transform:rotate(48deg);transform-origin:left center;box-shadow:calc(var(--k)*.5mm) calc(var(--k)*.5mm) 0 rgba(0,0,0,.2)}
.theme-detective .cv-title{display:inline-block;background:#fff;border:calc(var(--k)*.6mm) solid ${NAVY};border-radius:calc(var(--k)*3mm);padding:.12em .35em .16em;box-shadow:calc(var(--k)*1mm) calc(var(--k)*1mm) 0 ${NAVY};font-weight:700;font-size:2.35em;line-height:1.02;transform:rotate(-1.5deg)}
.theme-detective .cv-sub{font-weight:600;font-size:1.25em;margin-top:.5em}
.theme-detective .cv-meta{margin-top:.6em;font-weight:700;font-size:.9em;text-transform:uppercase;letter-spacing:.08em}
`,
};
