/* 原創插畫：雲樵道長。暖色晨光場景，人物在每張圖都由同一個函式畫出，長相一致。
   ZW.scene(name, mood)：name = hero | tea | think | scroll | luopan | brush
   ZW.avatar(mood)：只有半身的小頭像
   mood = calm | smile | think | talk */
var ZW = globalThis.ZW = globalThis.ZW || {};
(function () {
  'use strict';
  let seq = 0;
  const C = {
    ink: '#4a362c', hair: '#3e2d25', skin: '#f9d9b9', skinS: '#efc39c', blush: '#f3a38b', lip: '#b8604a',
    robe: '#5583bd', robeD: '#40699f', robeL: '#7aa3d6', collar: '#fffaf0', sash: '#e0a845', sashD: '#c48a2c',
    wood: '#d09a63', woodD: '#ad7746', woodL: '#e5b886', pine: '#77a873', pineD: '#5b8f5e', cloud: '#fffdf8',
    paper: '#fff8e8', jade: '#7cc6a6', shoe: '#7a5a44'
  };

  /* ---------- 人物 ---------- */
  function face(mood) {
    const eye = {
      calm: '<g class="eye"><ellipse cx="-10.5" cy="3" rx="2.8" ry="3.6" fill="' + C.ink + '"/><ellipse cx="10.5" cy="3" rx="2.8" ry="3.6" fill="' + C.ink + '"/><circle cx="-9.6" cy="1.8" r="1" fill="#fff"/><circle cx="11.4" cy="1.8" r="1" fill="#fff"/></g>',
      talk: '<g class="eye"><ellipse cx="-10.5" cy="3" rx="2.8" ry="3.6" fill="' + C.ink + '"/><ellipse cx="10.5" cy="3" rx="2.8" ry="3.6" fill="' + C.ink + '"/><circle cx="-9.6" cy="1.8" r="1" fill="#fff"/><circle cx="11.4" cy="1.8" r="1" fill="#fff"/></g>',
      smile: '<path d="M-15 4q4.5-6 9 0M6 4q4.5-6 9 0" fill="none" stroke="' + C.ink + '" stroke-width="2.4" stroke-linecap="round"/>',
      think: '<path d="M-15 3q4.5 4 9 0M6 3q4.5 4 9 0" fill="none" stroke="' + C.ink + '" stroke-width="2.4" stroke-linecap="round"/>'
    }[mood] || '';
    const mouth = {
      calm: '<path d="M-4 17q4 3 8 0" fill="none" stroke="' + C.lip + '" stroke-width="2" stroke-linecap="round"/>',
      smile: '<path d="M-6 15.5q6 7 12 0z" fill="#fff" stroke="' + C.lip + '" stroke-width="1.8" stroke-linejoin="round"/>',
      think: '<path d="M-3 17.5h6" stroke="' + C.lip + '" stroke-width="2" stroke-linecap="round"/>',
      talk: '<ellipse cx="0" cy="17.5" rx="3.6" ry="3" fill="#a24f3b"/>'
    }[mood] || '';
    const brow = mood === 'think' ? 'M-16-6q6-2 11 1M5-5q5-3 11-1' : 'M-16-5q6-4 11-1M5-6q5-3 11 1';
    return `<ellipse cx="-27" cy="4" rx="5" ry="8" fill="${C.skin}"/><ellipse cx="27" cy="4" rx="5" ry="8" fill="${C.skin}"/>
<ellipse cx="0" cy="2" rx="27" ry="30" fill="${C.skin}"/>
<path d="M-28 2q-3-34 28-35q31 1 28 35q-6-19-28-21q-22 2-28 21z" fill="${C.hair}"/>
<path d="M-28 2q-1 8 2 14q-6-6-6-14z M28 2q1 8-2 14q6-6 6-14z" fill="${C.hair}"/>
<circle cx="0" cy="-40" r="11" fill="${C.hair}"/><path d="M-10-36q10-6 20 0l-2 5h-16z" fill="${C.robe}"/>
<path d="M-19-43l38 5" stroke="${C.sash}" stroke-width="3.2" stroke-linecap="round"/><circle cx="20" cy="-37.6" r="3" fill="${C.jade}"/>
<path d="${brow}" fill="none" stroke="${C.hair}" stroke-width="2.4" stroke-linecap="round"/>${eye}
<circle cx="-16" cy="11" r="5" fill="${C.blush}" opacity=".42"/><circle cx="16" cy="11" r="5" fill="${C.blush}" opacity=".42"/>
<path d="M0 6v5" stroke="${C.skinS}" stroke-width="2" stroke-linecap="round"/>
<path d="M-8 13.5q4-3 8-1q4-2 8 1" fill="none" stroke="${C.hair}" stroke-width="1.6" stroke-linecap="round"/>${mouth}
<path d="M-3 22q3 15 3 17q0-2 3-17q-3 2-6 0z" fill="${C.hair}"/>`;
  }
  /* 衣袖：肩 S、肘 E、手 H；drop 是寬袖下垂的長度 */
  function arm(S, E, H, drop, back) {
    const d = drop || 18;
    return `<path d="M${E[0]} ${E[1]}Q${(E[0] + H[0]) / 2} ${Math.max(E[1], H[1]) + d + 8} ${H[0]} ${H[1] + d}L${H[0]} ${H[1]}z" fill="${back ? C.robeD : C.robe}" opacity=".9"/>
<path d="M${S[0]} ${S[1]}Q${E[0]} ${E[1]} ${H[0]} ${H[1]}" fill="none" stroke="${C.robeD}" stroke-width="24" stroke-linecap="round"/>
<path d="M${S[0]} ${S[1]}Q${E[0]} ${E[1]} ${H[0]} ${H[1]}" fill="none" stroke="${back ? C.robeD : C.robeL}" stroke-width="19" stroke-linecap="round"/>
<ellipse cx="${H[0]}" cy="${H[1]}" rx="11.5" ry="9.5" fill="${C.collar}" stroke="${C.robeD}" stroke-width="1.5"/><circle cx="${H[0]}" cy="${H[1] + 1}" r="6.5" fill="${C.skin}"/>`;
  }
  const ARMS = {   // [肩, 肘, 手] × 左右（以畫面左右為準）
    whisk: [[[-31, 44], [-40, 80], [-18, 100]], [[31, 44], [46, 74], [38, 92]]],
    clasp: [[[-31, 44], [-38, 80], [-5, 94]], [[31, 44], [38, 80], [5, 94]]],
    luopan: [[[-31, 44], [-40, 82], [-22, 104]], [[31, 44], [40, 82], [22, 104]]],
    scroll: [[[-31, 44], [-48, 74], [-34, 96]], [[31, 44], [48, 74], [34, 96]]],
    tea: [[[-31, 44], [-42, 84], [-24, 108]], [[31, 44], [40, 78], [22, 96]]],
    chin: [[[-31, 44], [-36, 84], [-4, 104]], [[31, 44], [40, 74], [10, 36]]],
    brush: [[[-31, 44], [-42, 86], [-30, 112]], [[31, 44], [44, 84], [30, 108]]],
    lap: [[[-31, 44], [-42, 88], [-7, 116]], [[31, 44], [42, 88], [7, 116]]]
  };
  function person(o) {   // o: { x, y, s, pose: stand|sit, arms, mood, prop }
    const id = o.id, a = ARMS[o.arms] || ARMS.clasp, sit = o.pose === 'sit';
    const body = sit
      ? `<path d="M-30 36C-46 42-52 72-50 112L50 112C52 72 46 42 30 36z" fill="url(#${id}r)"/><ellipse cx="0" cy="124" rx="70" ry="20" fill="${C.robeD}"/><ellipse cx="0" cy="118" rx="62" ry="15" fill="${C.robe}"/>`
      : `<path d="M-30 36C-46 41-52 70-50 110L-57 186Q0 197 57 186L50 110C52 70 46 41 30 36z" fill="url(#${id}r)"/>
<path d="M0 66V190" stroke="${C.robeD}" stroke-width="1.6" opacity=".7"/><path d="M-50 150q8 20 4 38M50 150q-8 20-4 38" fill="none" stroke="${C.robeD}" stroke-width="1.4" opacity=".5"/>
<ellipse cx="-16" cy="191" rx="11" ry="5" fill="${C.shoe}"/><ellipse cx="16" cy="191" rx="11" ry="5" fill="${C.shoe}"/>`;
    const sash = `<rect x="-47" y="98" width="94" height="11" rx="4" fill="${C.sash}"/><path d="M9 108l4 34M15 108l8 30" stroke="${C.sashD}" stroke-width="4" stroke-linecap="round"/>
<g transform="translate(0 103.5)"><circle r="8.5" fill="#fff" stroke="${C.sashD}" stroke-width="1.2"/><path d="M0-8.5a8.5 8.5 0 0 1 0 17a4.25 4.25 0 0 1 0-8.5a4.25 4.25 0 0 0 0-8.5z" fill="${C.ink}"/><circle cy="-4.25" r="1.4" fill="#fff"/><circle cy="4.25" r="1.4" fill="${C.ink}"/></g>`;
    const collar = `<rect x="-7" y="24" width="14" height="14" fill="${C.skinS}"/><path d="M-15 31L3 69l7-5L-6 31z M15 31L-1 57l-6-4L6 31z" fill="${C.collar}"/>`;
    const prop = PROPS[o.prop] ? PROPS[o.prop](o) : '';
    return `<g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">
<ellipse cx="0" cy="${sit ? 140 : 195}" rx="${sit ? 80 : 52}" ry="${sit ? 9 : 7}" fill="#c98b5a" opacity=".18"/>
${body}${collar}${sit ? '' : sash}${sit ? `<rect x="-47" y="96" width="94" height="10" rx="4" fill="${C.sash}"/>` : ''}
${o.behind || ''}${arm(...a[0], 18)}${o.arms === 'chin' ? '' : arm(...a[1], 18)}${prop}
<g>${face(o.mood || 'calm')}</g>${o.arms === 'chin' ? arm(...a[1], 18) : ''}</g>`;
  }
  const PROPS = {
    whisk: () => `<path d="M38 96L60 30" stroke="${C.woodD}" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="30" r="3.5" fill="${C.sash}"/>
<g class="whisk" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M60 30q24 8 22 56"/><path d="M60 30q30 14 28 48"/><path d="M60 30q16 12 12 60"/><path d="M60 30q34 4 36 36"/></g>`,
    luopan: () => `<g transform="translate(0 106)"><circle r="27" fill="${C.woodL}" stroke="${C.woodD}" stroke-width="2"/><circle r="20" fill="${C.paper}" stroke="${C.sashD}" stroke-width="1"/><circle r="13" fill="none" stroke="${C.sashD}" stroke-width=".8"/><circle r="6" fill="${C.sash}"/>
${Array.from({ length: 8 }, (_, i) => `<path d="M0-13V-20" stroke="${C.sashD}" stroke-width=".8" transform="rotate(${i * 45})"/>`).join('')}<path d="M0-5L0 5" stroke="#d9534f" stroke-width="1.8" stroke-linecap="round"/></g>`,
    scroll: () => `<g transform="translate(0 100)"><rect x="-34" y="-14" width="68" height="34" fill="${C.paper}" stroke="${C.woodL}" stroke-width="1"/><rect x="-40" y="-17" width="6" height="40" rx="3" fill="${C.woodD}"/><rect x="34" y="-17" width="6" height="40" rx="3" fill="${C.woodD}"/>
<g fill="${C.sashD}">${[[-22, -6], [-12, 2], [-2, -3], [8, 5], [18, -5], [24, 8], [-18, 10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`).join('')}</g><path d="M-22-6L-12 2L-2-3L8 5L18-5" fill="none" stroke="${C.sashD}" stroke-width=".7"/></g>`,
    tea: () => `<g transform="translate(22 92)"><path d="M-8 0h16l-2 10h-12z" fill="#fff" stroke="${C.woodL}" stroke-width="1"/></g>`,
    brush: () => `<path d="M30 104L44 74" stroke="${C.woodD}" stroke-width="3.2" stroke-linecap="round"/><path d="M28 108l2-6 3 2z" fill="${C.ink}"/>`
  };

  /* ---------- 場景元件 ---------- */
  const defs = id => `<defs>
<linearGradient id="${id}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffdca0"/><stop offset=".55" stop-color="#ffefcc"/><stop offset="1" stop-color="#fff8ea"/></linearGradient>
<linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.robeL}"/><stop offset=".45" stop-color="${C.robe}"/><stop offset="1" stop-color="${C.robeD}"/></linearGradient>
<radialGradient id="${id}sun"><stop offset="0" stop-color="#fff3c4"/><stop offset=".55" stop-color="#ffd978"/><stop offset="1" stop-color="#ffd978" stop-opacity="0"/></radialGradient>
<linearGradient id="${id}m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5c9a6"/><stop offset="1" stop-color="#fbe2c6"/></linearGradient>
<linearGradient id="${id}m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eeb48d"/><stop offset="1" stop-color="#f8d4b3"/></linearGradient>
<linearGradient id="${id}beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4cc" stop-opacity=".85"/><stop offset="1" stop-color="#fff4cc" stop-opacity="0"/></linearGradient>
<linearGradient id="${id}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe8cd"/><stop offset="1" stop-color="#f6dcb8"/></linearGradient>
</defs>`;
  const sun = (id, x, y, r) => `<g class="sun"><circle cx="${x}" cy="${y}" r="${r * 1.9}" fill="url(#${id}sun)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd56f"/><circle cx="${x}" cy="${y}" r="${r * .78}" fill="#ffe08e"/></g>
<g class="rays" style="transform-origin:${x}px ${y}px">${Array.from({ length: 12 }, (_, i) => `<path d="M${x - 4} ${y - r - 10}L${x} ${y - r - 34}L${x + 4} ${y - r - 10}z" fill="#ffd56f" opacity=".45" transform="rotate(${i * 30} ${x} ${y})"/>`).join('')}</g>`;
  const cloud = (x, y, s, cls) => `<g class="${cls || 'cl'}" transform="translate(${x} ${y}) scale(${s})"><path d="M-40 10q-2-16 16-16q4-14 22-12q12-12 28 0q20-4 24 14q16 2 14 14z" fill="${C.cloud}"/><path d="M-40 10h104" stroke="#f3dcc0" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>`;
  const mountains = id => `<path d="M0 205L40 160L72 182L118 128L160 176L196 150L240 190L290 140L338 178L372 152L400 170V300H0z" fill="url(#${id}m1)"/>
<path d="M0 230L52 192L96 216L150 180L206 222L262 188L318 220L360 198L400 214V300H0z" fill="url(#${id}m2)"/>`;
  const pine = (x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><path d="M0 0q-6-50 10-96q6-20-4-40" fill="none" stroke="${C.woodD}" stroke-width="9" stroke-linecap="round"/>
<path d="M6-70q-34-8-56 6q22 6 56 2z" fill="${C.pineD}"/><path d="M8-100q30-14 58-4q-26 10-58 8z" fill="${C.pine}"/><path d="M4-130q-26-14-48-4q20 10 48 8z" fill="${C.pine}"/><path d="M6-150q16-14 34-8q-14 10-34 10z" fill="${C.pineD}"/>
<path d="M2-40q-28-4-44 8q20 4 44-2z" fill="${C.pine}"/></g>`;
  const birds = (x, y) => `<g class="birds" fill="none" stroke="#b98a64" stroke-width="1.6" stroke-linecap="round"><path d="M${x} ${y}q5-5 10 0q5-5 10 0"/><path d="M${x + 26} ${y - 12}q4-4 8 0q4-4 8 0"/><path d="M${x - 18} ${y - 6}q3-3 6 0q3-3 6 0"/></g>`;
  const table = (x, y, w) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="0" width="${w}" height="12" rx="4" fill="${C.wood}"/><rect x="${-w / 2}" y="10" width="${w}" height="5" fill="${C.woodD}"/>
<rect x="${-w / 2 + 12}" y="14" width="9" height="30" fill="${C.woodD}"/><rect x="${w / 2 - 21}" y="14" width="9" height="30" fill="${C.woodD}"/></g>`;
  const teaset = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-20 0q-2-20 20-22q22 2 20 22z" fill="#fff" stroke="${C.woodL}" stroke-width="1.4"/><path d="M20-12q14-2 12 10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M-20-8l-12-8" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
<rect x="-6" y="-28" width="12" height="6" rx="3" fill="#fff" stroke="${C.woodL}" stroke-width="1"/><path d="M-12-6h24" stroke="${C.sash}" stroke-width="2"/>
<g class="steam" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".9"><path d="M-6-34q-6-8 0-14q6-6 0-14"/><path d="M6-36q6-8 0-14q-6-6 0-12"/></g></g>`;
  const cup = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-8-10h16l-2 10h-12z" fill="#fff" stroke="${C.woodL}" stroke-width="1"/><g class="steam" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M0-14q-4-6 0-10q4-4 0-9"/></g></g>`;
  const beams = id => `<g class="beam"><path d="M150 0L210 0L330 300L210 300z" fill="url(#${id}beam)" opacity=".7"/><path d="M226 0L256 0L376 300L320 300z" fill="url(#${id}beam)" opacity=".5"/></g>`;

  const SCENES = {
    hero: (id, mood) => `<rect width="400" height="300" fill="url(#${id}sky)"/>${sun(id, 200, 96, 46)}
${cloud(70, 70, .8, 'cl')}${cloud(330, 52, .65, 'cl2')}${birds(292, 98)}${mountains(id)}
<path d="M0 240q60-14 120-4t140-6t140 8V300H0z" fill="${C.cloud}" opacity=".9"/>
<path d="M118 300q4-44 30-62q40-14 92-6q38 8 54 30q8 18 10 38z" fill="#e7b78c"/><path d="M140 252q50-12 120-2" stroke="#d9a275" stroke-width="3" fill="none" stroke-linecap="round"/>
${pine(300, 262, .8, false)}
${person({ id, x: 196, y: 64, s: .86, pose: 'stand', arms: 'whisk', mood, prop: 'whisk' })}
<path d="M0 286q80-16 160-4t240-2V300H0z" fill="${C.cloud}"/>${cloud(40, 250, .7, 'cl2')}`,
    tea: (id, mood) => `<rect width="400" height="300" fill="url(#${id}wall)"/>
<circle cx="200" cy="112" r="92" fill="url(#${id}sky)"/>${sun(id, 248, 82, 22).replace('class="rays"', 'class="rays" opacity=".6"')}
<g clip-path="url(#${id}win)"><path d="M108 160L150 120L180 142L220 104L260 140L300 120V220H108z" fill="url(#${id}m1)"/>${cloud(170, 70, .5, 'cl')}
<path d="M276 210q4-60 10-110M290 210q2-50 0-96" stroke="${C.pine}" stroke-width="4" fill="none"/><path d="M286 120q14-6 22 0q-12 4-22 0zM288 140q-14-6-22 0q12 4 22 0z" fill="${C.pine}"/></g>
<clipPath id="${id}win"><circle cx="200" cy="112" r="92"/></clipPath>
<circle cx="200" cy="112" r="92" fill="none" stroke="${C.woodL}" stroke-width="10"/><circle cx="200" cy="112" r="99" fill="none" stroke="${C.wood}" stroke-width="3"/>
${beams(id)}<rect y="230" width="400" height="70" fill="#f1cfa4"/><path d="M0 230h400" stroke="${C.woodL}" stroke-width="3"/>
${person({ id, x: 200, y: 84, s: .9, pose: 'sit', arms: 'tea', mood })}
${table(200, 196, 250)}${teaset(150, 196)}${cup(232, 196)}${cup(262, 196)}`,
    think: (id, mood) => `<rect width="400" height="300" fill="url(#${id}sky)"/>${sun(id, 300, 70, 34)}${cloud(90, 60, .7, 'cl')}${cloud(250, 120, .5, 'cl2')}${mountains(id)}
${pine(58, 300, 1.2, true)}<path d="M120 300q10-40 80-44q70 4 80 44z" fill="#e3b088"/><path d="M140 262q60-12 120 0" stroke="#d29b70" stroke-width="3" fill="none"/>
${person({ id, x: 200, y: 136, s: .78, pose: 'sit', arms: 'chin', mood })}
<path d="M0 292q100-12 200 0t200 0V300H0z" fill="${C.cloud}"/>`,
    scroll: (id, mood) => `<rect width="400" height="300" fill="url(#${id}wall)"/>
<rect x="244" y="26" width="132" height="150" fill="url(#${id}sky)"/>${sun(id, 332, 70, 20).replace('class="rays"', 'class="rays" opacity="0"')}${cloud(290, 120, .4, 'cl')}
<g stroke="${C.woodD}" stroke-width="4"><rect x="244" y="26" width="132" height="150" fill="none" stroke-width="8"/><path d="M288 26V176M332 26V176M244 76H376M244 126H376" stroke-width="3"/></g>
<path d="M244 176L376 176L300 300L150 300z" fill="url(#${id}beam)" opacity=".6"/>
<g transform="translate(46 130)"><rect width="56" height="12" rx="2" fill="${C.robeL}"/><rect y="12" width="60" height="12" rx="2" fill="${C.sash}"/><rect y="24" width="54" height="12" rx="2" fill="${C.pine}"/></g>
<rect y="232" width="400" height="68" fill="#f1cfa4"/>
${person({ id, x: 180, y: 100, s: .82, pose: 'sit', arms: 'scroll', mood, prop: 'scroll' })}
${table(180, 204, 220)}`,
    luopan: (id, mood) => `<rect width="400" height="300" fill="url(#${id}sky)"/>${sun(id, 86, 80, 30)}
<g fill="#e7b153" opacity=".7">${[[262, 46], [292, 40], [318, 52], [340, 70], [348, 96], [374, 104], [380, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2"/>`).join('')}</g>
<path d="M262 46L292 40L318 52L340 70L348 96L374 104L380 82L348 96" fill="none" stroke="#e7b153" stroke-width="1.2" opacity=".55"/>
${cloud(170, 50, .55, 'cl2')}${mountains(id)}<path d="M0 262q100-18 200-6t200 0V300H0z" fill="#f1d0a8"/>
${person({ id, x: 200, y: 70, s: .86, pose: 'stand', arms: 'luopan', mood, prop: 'luopan' })}${birds(60, 150)}`,
    brush: (id, mood) => `<rect width="400" height="300" fill="url(#${id}wall)"/>${beams(id)}
<g transform="translate(40 40)"><rect width="74" height="110" fill="${C.paper}" stroke="${C.woodL}" stroke-width="2"/><text x="37" y="72" text-anchor="middle" font-size="52" font-family="serif" fill="${C.ink}" opacity=".85">命</text></g>
<g transform="translate(300 34)"><rect width="64" height="96" fill="${C.paper}" stroke="${C.woodL}" stroke-width="2"/><text x="32" y="44" text-anchor="middle" font-size="30" font-family="serif" fill="${C.ink}" opacity=".8">道</text><text x="32" y="80" text-anchor="middle" font-size="30" font-family="serif" fill="${C.ink}" opacity=".8">法</text></g>
<rect y="236" width="400" height="64" fill="#f1cfa4"/>
${person({ id, x: 200, y: 92, s: .82, pose: 'sit', arms: 'brush', mood, prop: 'brush' })}
${table(200, 192, 260)}<rect x="120" y="182" width="110" height="12" fill="${C.paper}" stroke="${C.woodL}" stroke-width="1"/><circle cx="262" cy="186" r="9" fill="${C.ink}" opacity=".75"/>`
  };

  ZW.scene = function (name, mood, label) {
    const id = 'zs' + (++seq), f = SCENES[name] || SCENES.hero;
    return `<svg class="scene" viewBox="0 0 400 300" role="img" aria-label="${label || '雲樵道長'}">${defs(id)}${f(id, mood || 'calm')}</svg>`;
  };
  ZW.avatar = function (mood) {
    const id = 'za' + (++seq);
    return `<svg class="ava" viewBox="-60 -60 120 120" role="img" aria-label="雲樵道長">${defs(id)}<clipPath id="${id}c"><circle cx="0" cy="0" r="58"/></clipPath><circle cx="0" cy="0" r="58" fill="#ffe7a8"/>
<g clip-path="url(#${id}c)">${person({ id, x: 0, y: -2, s: .9, pose: 'sit', arms: 'clasp', mood: mood || 'smile' })}</g></svg>`;
  };
})();
