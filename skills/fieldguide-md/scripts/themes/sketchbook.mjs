// Sketchbook: field notes in a watercolour sketchbook. Handwriting type, pencil outlines,
// translucent washes that darken where they overlap, washi tape, paint-dab month marks.

const INK = '#2f3440';
const PENCIL = '#454b58';
const PAPER = '#fbf9f2';

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' seed='3'/><feColorMatrix values='0 0 0 0 .35 0 0 0 0 .32 0 0 0 0 .26 0 0 0 .1 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

export default {
  id: 'sketchbook',
  label: 'Watercolor sketchbook',
  mood: 'Hand-lettered notes, pencil lines and soft washes on cold-press paper, with washi tape.',
  fonts: ['Caveat:wght@500..700', 'Patrick+Hand', 'Klee+One:wght@400;600'],
  palette: ['#2f8f83', '#d9576b', '#e0a526', '#4a6fb5', '#8a6bb8', '#6aa04a', '#e0804a', '#5b7a8c'],
  labels: { marks: 'How I knew it', season: 'When', size: 'How big', habitat: 'Where', alike: 'Not to mix up with', index: 'Contents', howto: 'How to use these notes', no: 'Page' },
  defs:
    '<filter id="skw" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter>' +
    '<filter id="skp" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.2" xChannelSelector="R" yChannelSelector="G"/></filter>',
  css: `
.theme-sketchbook{--fs:8.7pt;background-color:${PAPER};background-image:${GRAIN};color:${INK};font-family:"Patrick Hand","Klee One","Hiragino Maru Gothic ProN","Yu Gothic",system-ui,sans-serif}
.theme-sketchbook .eh{position:relative}
.theme-sketchbook .eh-meta{display:flex;justify-content:space-between;align-items:center;font-family:"Caveat","Klee One",cursive;font-size:1.15em}
.theme-sketchbook .eh-no .rn{display:none}
.theme-sketchbook .eh-no .an{color:${PENCIL}}
.theme-sketchbook .chip{background:color-mix(in srgb,var(--g) 70%,transparent);color:${INK};padding:.02em .7em .08em;border-radius:46% 54% 50% 50%/62% 52% 48% 38%;font-family:"Caveat","Klee One",cursive;font-weight:700;font-size:1.05em}
.theme-sketchbook .eh-name{position:relative;display:inline-block;font-family:"Caveat","Klee One",cursive;font-weight:700;font-size:2.7em;line-height:.95;letter-spacing:.005em;z-index:0}
.theme-sketchbook .eh-name::after{content:"";position:absolute;left:-.1em;right:-.2em;bottom:.04em;height:.36em;background:var(--g);opacity:.32;border-radius:48% 52% 45% 55%/60% 45% 55% 40%;z-index:-1;transform:rotate(-.8deg)}
.theme-sketchbook .eh-sci{font-family:"Caveat","Klee One",cursive;font-size:1.35em;color:${PENCIL};line-height:1.05}
.theme-sketchbook .eh-sci i{font-style:normal}
.theme-sketchbook .eh-alt{margin-inline-start:.4em;font-size:.85em}
.theme-sketchbook .lb{display:block;font-family:"Caveat","Klee One",cursive;font-weight:700;font-size:1.3em;line-height:1;color:${PENCIL};margin-bottom:.15em}
.theme-sketchbook .lb::after{content:"";display:block;height:calc(var(--k)*.35mm);background:var(--g);opacity:.55;border-radius:50%;width:2.4em;margin-top:.12em;transform:rotate(-1deg)}
.theme-sketchbook .hb .lb{display:inline;font-size:1.2em;margin-inline-end:.3em}
.theme-sketchbook .hb .lb::after{display:none}
.theme-sketchbook .plate{background:#fffefa;border:calc(var(--k)*.3mm) solid rgba(69,75,88,.55);border-radius:calc(var(--k)*.8mm) calc(var(--k)*1.2mm) calc(var(--k)*.7mm) calc(var(--k)*1.4mm);box-shadow:0 calc(var(--k)*.4mm) calc(var(--k)*1.4mm) rgba(60,50,30,.16);transform:rotate(-.6deg)}
.theme-sketchbook .plate::before{content:"";position:absolute;z-index:2;top:calc(var(--k)*-1.7mm);left:18%;width:34%;height:calc(var(--k)*4mm);background:color-mix(in srgb,var(--g) 55%,#ffffff);opacity:.82;transform:rotate(-3deg);box-shadow:0 0 calc(var(--k)*.4mm) rgba(0,0,0,.12);clip-path:polygon(0 8%,4% 0,8% 10%,100% 0,96% 50%,100% 92%,5% 100%,0 60%,3% 40%)}
.theme-sketchbook .plate>svg{inset:6%;width:88%;height:88%;filter:url(#skw)}
.theme-sketchbook .plate>img{border-radius:calc(var(--k)*.8mm)}
.theme-sketchbook .ph-note{font-family:"Caveat","Klee One",cursive;font-size:1.2em;color:${PENCIL}}
.theme-sketchbook .pl *{fill:none;stroke:${PENCIL};stroke-opacity:.82;stroke-width:.55;stroke-linejoin:round;stroke-linecap:round}
.theme-sketchbook .pl .s1{fill:var(--t1);fill-opacity:.66}
.theme-sketchbook .pl .s2{fill:var(--t2);fill-opacity:.6}
.theme-sketchbook .pl .s3{fill:#fff;fill-opacity:.7}
.theme-sketchbook .pl .s4{fill:#4a4452;fill-opacity:.62}
.theme-sketchbook .pl .ln{stroke-width:.4;stroke-opacity:.6}
.theme-sketchbook .pl .lg{stroke-width:1.5;stroke-opacity:.75}
.theme-sketchbook .pl .fr{stroke:var(--t2);stroke-opacity:.8;stroke-width:1.9}
.theme-sketchbook .pl .fs{stroke:var(--t1);stroke-opacity:.8;stroke-width:1.9}
.theme-sketchbook .pl .hl{fill:#fff;fill-opacity:.4;stroke:none}
.theme-sketchbook .pl .sh{fill:#3a3050;fill-opacity:.16;stroke:none}
.theme-sketchbook .pl .gd{fill:#7a6f5a;fill-opacity:.2;stroke:none}
.theme-sketchbook .pl .ph{stroke-dasharray:1.5 2.2}
.theme-sketchbook .pl .mk circle{fill:#fffefa;fill-opacity:.92;stroke:${INK};stroke-opacity:.8;stroke-width:.75}
.theme-sketchbook .pl .mk text{fill:${INK};stroke:none;font-family:"Caveat",cursive;font-weight:700;font-size:8.4px}
.theme-sketchbook .marks li{line-height:1.2}
.theme-sketchbook .marks .n{font-family:"Caveat","Klee One",cursive;font-weight:700;font-size:1.15em;border:calc(var(--k)*.3mm) solid ${PENCIL};border-radius:48% 52% 50% 50%/55% 45% 55% 45%}
.theme-sketchbook .sn-label{font-family:"Caveat","Klee One",cursive;font-size:1.05em;line-height:1}
.theme-sketchbook .sn-bar{gap:calc(var(--k)*.3mm)}
.theme-sketchbook .sn-bar i{font-family:"Caveat","Klee One",cursive;font-size:.98em;line-height:1.35;color:${PENCIL};border:calc(var(--k)*.22mm) solid rgba(69,75,88,.4);border-radius:46% 54% 50% 50%/58% 50% 50% 42%}
.theme-sketchbook .sn-bar i.on{background:color-mix(in srgb,var(--g) 72%,transparent);border-color:color-mix(in srgb,var(--g) 90%,#000000);color:${INK};font-weight:700}
.theme-sketchbook .rl{filter:url(#skp)}
.theme-sketchbook .rl-axis{stroke:${PENCIL};stroke-width:.55;fill:none}
.theme-sketchbook .rl-sub{stroke:${PENCIL};stroke-width:.35;fill:none}
.theme-sketchbook .rl-bar{fill:var(--g);fill-opacity:.6;stroke:${PENCIL};stroke-width:.55}
.theme-sketchbook .rl-cap{stroke:${PENCIL};stroke-width:.55}
.theme-sketchbook .rl-txt{fill:${PENCIL};font-family:"Caveat",cursive;font-size:6.6px;font-weight:600}
.theme-sketchbook .sz-cap{font-family:"Caveat","Klee One",cursive;font-size:1.2em;line-height:1}
.theme-sketchbook .al{background:color-mix(in srgb,var(--g) 11%,#fffefa);padding:calc(var(--k)*1.8mm) calc(var(--k)*2.4mm);border-radius:calc(var(--k)*1.2mm) calc(var(--k)*.8mm) calc(var(--k)*1.4mm) calc(var(--k)*.8mm);border:calc(var(--k)*.25mm) dashed rgba(69,75,88,.5)}
.theme-sketchbook .al b{font-family:"Caveat","Klee One",cursive;font-size:1.2em;font-weight:700}
.theme-sketchbook .al .pg{font-family:"Caveat",cursive;font-size:1.05em;color:${PENCIL};text-decoration:underline wavy;text-decoration-thickness:.07em}
.theme-sketchbook .caution{border:calc(var(--k)*.35mm) solid #c25;border-radius:calc(var(--k)*1mm);padding:.4em .8em;color:#8a2030;transform:rotate(-.5deg)}
.theme-sketchbook .caution b{font-family:"Caveat",cursive;font-size:1.2em}
.theme-sketchbook .tab{opacity:.9;filter:url(#skp)}
.theme-sketchbook .tabs-right .tab{border-radius:calc(var(--k)*2mm) 0 0 calc(var(--k)*2mm)}
.theme-sketchbook .tabs-left .tab{border-radius:0 calc(var(--k)*2mm) calc(var(--k)*2mm) 0}
.theme-sketchbook .tab span{font-family:"Caveat","Klee One",cursive;font-weight:700;font-size:1em}
.theme-sketchbook .pf{font-family:"Caveat","Klee One",cursive;font-size:1.05em}
.theme-sketchbook .pf-notice{color:#8a2030}
.theme-sketchbook .pg-title{font-family:"Caveat","Klee One",cursive;font-weight:700;font-size:2.4em;line-height:.95}
.theme-sketchbook .ix-n{font-size:.5em;color:${PENCIL}}
.theme-sketchbook .ht-intro{font-size:1.05em;line-height:1.3}
.theme-sketchbook .ht-intro p+p{margin-top:.5em}
.theme-sketchbook .lg p{line-height:1.25}
.theme-sketchbook .tab-demo{border-radius:calc(var(--k)*2mm)}
.theme-sketchbook .grp-list .chip{font-size:1.15em}
.theme-sketchbook .grp-list .gn{color:${PENCIL}}
.theme-sketchbook .notice{border:calc(var(--k)*.35mm) solid #c25;border-radius:calc(var(--k)*1.4mm);padding:calc(var(--k)*2mm) calc(var(--k)*2.6mm);margin-top:auto;transform:rotate(-.4deg);background:rgba(255,255,255,.55)}
.theme-sketchbook .notice h3{font-family:"Caveat",cursive;font-size:1.5em;color:#8a2030;line-height:1}
.theme-sketchbook .ix-list{gap:calc(var(--k)*.95mm)}
.theme-sketchbook .ix-name{font-family:"Caveat","Klee One",cursive;font-size:1.3em;line-height:1.05;font-weight:700}
.theme-sketchbook .ix-sci,.theme-sketchbook .ix-see{font-style:normal;color:${PENCIL};font-size:.98em}
.theme-sketchbook .ix-pg{font-family:"Caveat",cursive;font-size:1.2em}
.theme-sketchbook .dot{opacity:.8}
.theme-sketchbook.pg-cover{background-color:#4a6577;background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.045) 0 calc(var(--k)*.35mm),transparent calc(var(--k)*.35mm) calc(var(--k)*.8mm)),repeating-linear-gradient(90deg,rgba(0,0,0,.05) 0 calc(var(--k)*.35mm),transparent calc(var(--k)*.35mm) calc(var(--k)*.8mm));color:${INK}}
.theme-sketchbook .cv{gap:calc(var(--k)*3.4mm)}
.theme-sketchbook .cv-ed{font-family:"Caveat","Klee One",cursive;color:#eaf0f3;font-size:1.3em;min-height:1.1em;text-align:center}
.theme-sketchbook .cv-art{flex:1 1 0;background:#fffefa;transform:rotate(1.2deg);box-shadow:0 calc(var(--k)*.8mm) calc(var(--k)*2.6mm) rgba(0,0,0,.28)}
.theme-sketchbook .cv-text{background:${PAPER};padding:calc(var(--k)*3mm) calc(var(--k)*3mm) calc(var(--k)*2.6mm);transform:rotate(-1deg);box-shadow:0 calc(var(--k)*.6mm) calc(var(--k)*2mm) rgba(0,0,0,.25);text-align:center}
.theme-sketchbook .cv-title{font-family:"Caveat","Klee One",cursive;font-weight:700;font-size:3.2em;line-height:.9}
.theme-sketchbook .cv-sub{font-family:"Caveat","Klee One",cursive;font-size:1.5em;color:${PENCIL};line-height:1.05;margin-top:.2em}
.theme-sketchbook .cv-meta{font-size:.9em;color:${PENCIL};margin-top:.5em}
`,
};
