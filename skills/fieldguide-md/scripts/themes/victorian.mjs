// Victorian: a naturalist's engraved plate. Old-style serif, double rules, cross-hatched
// drawings in iron-gall ink on grey-green paper, Roman plate numbers, pigment-coloured tabs.
// All sizes scale with --k (page width / 105 mm).

const INK = '#1f2529';
const PAPER = '#e9e6d6';
const PLATE = '#f2efe1';
const ACC = '#2f6a5e';

const hatch = (id, gap, w, angle, cross) =>
  `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})"><rect width="${gap}" height="${gap}" fill="${PLATE}"/><path d="M0 ${gap / 2}H${gap}" stroke="${INK}" stroke-width="${w}"/></pattern>` +
  (cross ? `<pattern id="${id}x" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle + 80})"><path d="M0 ${gap / 2}H${gap}" stroke="${INK}" stroke-width="${w}"/></pattern>` : '');

export default {
  id: 'victorian',
  label: 'Victorian naturalist',
  mood: 'An engraved plate: old-style serif, cross-hatching, Roman plate numbers, pigment tabs.',
  fonts: ['IM+Fell+English:ital@0;1', 'IM+Fell+English+SC'],
  palette: ['#2f7a6a', '#a8453f', '#c8962c', '#2c4a7c', '#6a4a30', '#7a9a58', '#7a3e6a', '#5c6a78'],
  labels: { marks: 'Distinguishing marks', alike: 'Compare', index: 'Index of species', howto: 'Directions for use' },
  defs:
    `<pattern id="vh0" width="1.3" height="1.3" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="1.3" height="1.3" fill="${PLATE}"/><path d="M0 .65H1.3" stroke="${INK}" stroke-width=".5"/></pattern>` +
    `<pattern id="vh0x" width="1.3" height="1.3" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)"><path d="M0 .65H1.3" stroke="${INK}" stroke-width=".36"/></pattern>` +
    hatch('vh1', 1.5, 0.4, 38) + hatch('vh2', 2.1, 0.32, 38) + hatch('vh3', 3.3, 0.26, 38) +
    `<pattern id="vgd" width="1" height="1.1" patternUnits="userSpaceOnUse"><path d="M0 .55H1" stroke="${INK}" stroke-width=".26"/></pattern>`,
  css: `
.theme-victorian{--fs:8.1pt;background:${PAPER};color:${INK};font-family:"IM Fell English","Hoefler Text","Iowan Old Style",Georgia,"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif;font-variant-numeric:oldstyle-nums}
.theme-victorian::before{content:"";position:absolute;inset:calc(var(--k)*3mm);border:calc(var(--k)*.5mm) solid ${INK};box-shadow:inset 0 0 0 calc(var(--k)*.75mm) ${PAPER},inset 0 0 0 calc(var(--k)*1mm) ${INK};pointer-events:none}
.theme-victorian b{font-weight:400}
.theme-victorian .eh{text-align:center;padding-bottom:calc(var(--k)*1.6mm);border-bottom:calc(var(--k)*.25mm) solid ${INK}}
.theme-victorian .eh-meta{display:flex;justify-content:space-between;align-items:baseline;font-family:"IM Fell English SC",serif;letter-spacing:.12em;font-size:.86em}
.theme-victorian .eh-no .an{display:none}
.theme-victorian .eh-no .rn::before{content:attr(data-l) " "}
.theme-victorian .eh-no .rn::after{content:"."}
.theme-victorian .chip{background:none;color:${INK};padding:0 0 .05em;border-bottom:calc(var(--k)*.7mm) solid var(--g)}
.theme-victorian .eh-name{font-family:"IM Fell English SC","IM Fell English",serif;font-weight:400;font-size:2.05em;line-height:1.05;letter-spacing:.05em;margin:.18em 0 .06em}
.theme-victorian .eh-sci{font-size:1.14em;font-style:italic;color:${ACC}}
.theme-victorian .eh-sci i{font-style:italic}
.theme-victorian .eh-alt{font-style:normal;font-size:.85em;color:${INK};opacity:.78;margin-inline-start:.5em}
.theme-victorian .lb{display:block;font-family:"IM Fell English SC",serif;font-weight:400;letter-spacing:.13em;font-size:.82em;color:${ACC};border-bottom:calc(var(--k)*.2mm) solid rgba(31,37,41,.5);margin-bottom:.4em;padding-bottom:.08em}
.theme-victorian .hb .lb{display:inline;border:0;margin:0;padding:0;margin-inline-end:.4em}
.theme-victorian .plate{background:radial-gradient(ellipse at 50% 58%,#f7f4e8,#e9e4d0 85%);border:calc(var(--k)*.3mm) solid ${INK};box-shadow:inset 0 0 0 calc(var(--k)*.7mm) ${PLATE},inset 0 0 0 calc(var(--k)*.9mm) rgba(31,37,41,.55)}
.theme-victorian .plate>svg{inset:7%;width:86%;height:86%}
.theme-victorian .plate>img{inset:5%;width:90%;height:90%;filter:grayscale(1) contrast(1.1)}
.theme-victorian .ph-note{font-style:italic;font-size:.8em}
.theme-victorian .pl *{fill:none;stroke:${INK};stroke-width:.55;stroke-linejoin:round;stroke-linecap:round}
.theme-victorian .pl .s3{fill:${PLATE}}
.theme-victorian .pl .s4{fill:url(#vh0)}
.theme-victorian .pl .s1{fill:url(#vh2)}
.theme-victorian .pl .s2{fill:url(#vh1)}
.theme-victorian .plate[data-t1="0"] .s1{fill:url(#vh0)}
.theme-victorian .plate[data-t1="1"] .s1{fill:url(#vh1)}
.theme-victorian .plate[data-t1="3"] .s1{fill:url(#vh3)}
.theme-victorian .plate[data-t2="0"] .s2{fill:url(#vh0)}
.theme-victorian .plate[data-t2="2"] .s2{fill:url(#vh2)}
.theme-victorian .plate[data-t2="3"] .s2{fill:url(#vh3)}
.theme-victorian .pl .ln{stroke-width:.38;stroke-opacity:.9}
.theme-victorian .pl .lg{stroke-width:1.5}
.theme-victorian .pl .fr{stroke-width:1.4}
.theme-victorian .pl .fs{stroke-width:1.2}
.theme-victorian .pl .hl{fill:${PLATE};fill-opacity:.55;stroke:none}
.theme-victorian .pl .sh{fill:${INK};fill-opacity:.2;stroke:none}
.theme-victorian .pl .gd{fill:url(#vgd);stroke:none}
.theme-victorian .pl .ph{stroke-dasharray:1.6 1.6;stroke-width:.6}
.theme-victorian .pl .mk circle{fill:${PLATE};stroke:${INK};stroke-width:.6}
.theme-victorian .pl .mk text{fill:${INK};stroke:none;font-style:italic;font-size:6.8px;font-weight:400}
.theme-victorian .marks li{font-size:1.02em}
.theme-victorian .marks .n{font-style:italic;font-weight:400;border:calc(var(--k)*.22mm) solid ${INK};border-radius:50%;background:${PLATE}}
.theme-victorian .sn-label{font-style:italic;font-size:.9em}
.theme-victorian .sn-bar i{border:calc(var(--k)*.2mm) solid ${INK};border-inline-end-width:0;color:${INK};font-size:.76em}
.theme-victorian .sn-bar i:last-child{border-inline-end-width:calc(var(--k)*.2mm)}
.theme-victorian .sn-bar i.on{background:${INK};color:${PLATE}}
.theme-victorian .rl-axis{stroke:${INK};stroke-width:.4;fill:none}
.theme-victorian .rl-sub{stroke:${INK};stroke-width:.25;fill:none}
.theme-victorian .rl-bar{fill:url(#vh0);stroke:${INK};stroke-width:.5}
.theme-victorian .rl-cap{stroke:${INK};stroke-width:.5}
.theme-victorian .rl-txt{fill:${INK};font-style:italic;font-size:5.4px}
.theme-victorian .sz-cap{font-style:italic;font-size:.95em;margin-top:.1em}
.theme-victorian .al li{display:flex;gap:.35em;align-items:baseline;flex-wrap:wrap}
.theme-victorian .al li::before{content:"";flex:none;width:.34em;height:.34em;border:calc(var(--k)*.22mm) solid ${INK};transform:rotate(45deg);margin-inline-end:.25em}
.theme-victorian .al b{font-family:"IM Fell English SC",serif;letter-spacing:.04em}
.theme-victorian .al .pg{font-style:italic;color:${ACC}}
.theme-victorian .al-tell{font-style:italic;flex-basis:100%;padding-inline-start:1.1em}
.theme-victorian .caution{border:calc(var(--k)*.3mm) double ${INK};padding:.5em .8em;font-style:italic;text-align:center}
.theme-victorian .caution b{font-family:"IM Fell English SC",serif;font-style:normal;letter-spacing:.12em}
.theme-victorian .tab{border:calc(var(--k)*.25mm) solid ${INK};box-shadow:inset 0 0 0 calc(var(--k)*.3mm) rgba(255,255,255,.25)}
.theme-victorian .tabs-right .tab{border-inline-end:0;border-radius:calc(var(--k)*.9mm) 0 0 calc(var(--k)*.9mm)}
.theme-victorian .tabs-left .tab{border-inline-start:0;border-radius:0 calc(var(--k)*.9mm) calc(var(--k)*.9mm) 0}
.theme-victorian .tab span{font-family:"IM Fell English SC",serif;letter-spacing:.12em}
.theme-victorian .pf{justify-content:center;font-size:.8em}
.theme-victorian .pf-notice{font-style:italic;text-align:start;opacity:.85}
.theme-victorian .pf-no{font-style:italic;font-size:1.15em}
.theme-victorian .pg-title{text-align:center;font-family:"IM Fell English SC",serif;font-weight:400;font-size:1.55em;letter-spacing:.1em;padding-bottom:.3em;border-bottom:calc(var(--k)*.8mm) double ${INK}}
.theme-victorian .ix-n{font-size:.6em;letter-spacing:.05em;font-style:italic}
.theme-victorian .ht-intro p+p{margin-top:.5em}
.theme-victorian .ht-intro{font-style:italic;text-align:center}
.theme-victorian .lg-demo .sn-bar i{font-size:.72em}
.theme-victorian .lg p{font-size:1.02em}
.theme-victorian .tab-demo{border:calc(var(--k)*.25mm) solid ${INK};border-radius:calc(var(--k)*.9mm) 0 0 calc(var(--k)*.9mm);width:calc(var(--k)*12mm);margin-inline-start:auto}
.theme-victorian .ht-intro{text-align:center}
.theme-victorian .ht-intro li::before{content:"·"}
.theme-victorian .grp-list .gn{font-style:italic;opacity:.8}
.theme-victorian .notice{border:calc(var(--k)*.3mm) double ${INK};padding:.6em .9em;text-align:center;font-style:italic;margin-top:auto}
.theme-victorian .notice h3{font-family:"IM Fell English SC",serif;font-style:normal;font-weight:400;letter-spacing:.14em;color:${ACC};font-size:.95em;margin-bottom:.2em}
.theme-victorian .ix-list{gap:calc(var(--k)*1.05mm)}
.theme-victorian .ix-name{font-size:1.04em}
.theme-victorian .ix-sci,.theme-victorian .ix-see{font-style:italic;opacity:.8;font-size:.93em}
.theme-victorian .ix-pg{font-style:italic}
.theme-victorian .dot{border:calc(var(--k)*.15mm) solid ${INK}}
.theme-victorian.pg-cover .cv{align-items:center;text-align:center;justify-content:space-between;gap:calc(var(--k)*3mm)}
.theme-victorian .cv-ed{font-family:"IM Fell English SC",serif;letter-spacing:.2em;font-size:.95em;min-height:1.3em}
.theme-victorian .cv-art{flex:1 1 0;width:100%}
.theme-victorian .cv-title{font-family:"IM Fell English SC",serif;font-weight:400;font-size:2.6em;line-height:1.02;letter-spacing:.07em}
.theme-victorian .cv-sub{font-style:italic;font-size:1.25em;margin-top:.35em;color:${ACC}}
.theme-victorian .cv-text{border-top:calc(var(--k)*.3mm) solid ${INK};padding-top:calc(var(--k)*2.2mm);width:100%}
.theme-victorian .cv-meta{font-family:"IM Fell English SC",serif;letter-spacing:.14em;font-size:.8em;margin-top:.9em}
`,
};
