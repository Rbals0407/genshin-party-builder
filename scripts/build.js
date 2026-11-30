// 캐릭터 기본 데이터(genshin-db)와 공략 데이터(guides.json)를 템플릿에 끼워 단일 index.html을 만든다.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const R = (...x) => path.join(ROOT, ...x);
const g = require('genshin-db');

const ELEM = { Anemo: '바람', Geo: '바위', Electro: '번개', Dendro: '풀', Hydro: '물', Pyro: '불', Cryo: '얼음' };
const WEAP = { Sword: '한손검', Claymore: '양손검', Polearm: '장병기', Bow: '활', Catalyst: '법구' };

const names = g.characters('names', { matchCategories: true });
const chars = [];
for (const n of names) {
  const en = g.characters(n);
  const ko = g.characters(n, { resultLanguage: 'Korean' });
  if (!en || !ko) continue;
  chars.push({
    id: en.name,
    ko: ko.name,
    el: ELEM[en.elementText] || en.elementText || '',
    wp: WEAP[en.weaponText] || en.weaponText || '',
    r: en.rarity,
    v: en.version || '',
    // 캐릭터 아이콘: genshin-db에 들어 있는 HoYoWiki(HoYoLAB 공식 위키) 이미지 주소. 파일은 포함하지 않고 링크만 건다.
    img: en.images && en.images.hoyowiki_icon ? encodeURI(en.images.hoyowiki_icon) : ''
  });
}
chars.sort((a, b) => a.ko.localeCompare(b.ko, 'ko'));

const guides = Object.assign(
  JSON.parse(fs.readFileSync(R('data', 'guides.json'), 'utf8')),
  require(R('data', 'guides_new.js'))
);

// {{영문 세트명}} -> 게임 데이터의 한국어 세트명. 영문이 정확히 일치하지 않으면 영문을 그대로 남긴다.
const unresolved = new Set();
const koSet = (name) => {
  const en = g.artifacts(name);
  const ko = g.artifacts(name, { resultLanguage: 'Korean' });
  if (en && ko && en.name.toLowerCase() === name.toLowerCase()) return ko.name;
  unresolved.add(name);
  return `${name}(한국어명 확인 안 됨)`;
};
const walk = (v) => {
  if (typeof v === 'string') return v.replace(/\{\{(.+?)\}\}/g, (_, n) => koSet(n));
  if (Array.isArray(v)) return v.map(walk);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
  return v;
};
const rotations = require(R('data', 'rotations.js'));
const meta2 = require(R('data', 'meta.js'));
const best = require(R('data', 'best.js'));
const teamsx = require(R('data', 'teams_kqm.js'));
const multi = require(R('data', 'meta_multi.js'));
const rotb = require(R('data', 'rot_basic.js'));
const usage = require(R('data', 'usage_aza.js'));
for (const [k, b] of Object.entries(best)) { if (guides[k]) guides[k].best = b; else console.error('best without guide:', k); }
for (const k of Object.keys(guides)) guides[k] = walk(guides[k]);

// 파티원 세팅: 공략이 있는 19명은 공략에서, 나머지는 builds.js에서
const builds = {};
for (const [k, v] of Object.entries(guides)) {
  builds[k] = {
    role: v.role,
    sets: v.artifacts.flatMap(a => a.sets.map(s => (v.artifacts.length > 1 ? `[${a.context}] ` : '') + s)).slice(0, 5),
    sands: v.mainStats.sands, goblet: v.mainStats.goblet, circlet: v.mainStats.circlet,
    stats: v.substats, talent: v.talent, ver: v.checkedAt ? v.confidence.split('.')[0] : '', url: v.sources[0].url, full: true
  };
}
for (const [k, a] of Object.entries(require(R('data', 'builds.js')))) {
  builds[k] = walk({ role: a[0], sets: a[1], sands: a[2], goblet: a[3], circlet: a[4], stats: a[5], talent: a[6], ver: a[7], url: a[8].startsWith('http') ? a[8] : `https://keqingmains.com/q/${a[8]}-quickguide/`, full: false });
}
if (unresolved.size) console.log('세트명 한국어 미확인:', [...unresolved].join(' | '));

// 가이드 데이터 검증: 팀원 id가 모두 게임 데이터에 존재해야 한다.
const ids = new Set(chars.map(c => c.id));
let bad = 0;
for (const [k, v] of Object.entries(guides)) {
  if (!ids.has(k)) { console.error('guide key not in roster:', k); bad++; }
  for (const t of v.teams) for (const m of t.members) if (!ids.has(m.id)) { console.error('unknown member:', k, m.id); bad++; }
  if (v.best) {
    for (const m of v.best.members) {
      if (!ids.has(m.id)) { console.error('unknown best member:', k, m.id); bad++; }
      for (const a of m.alts) if (!ids.has(a.id)) { console.error('unknown alt:', k, a.id); bad++; }
    }
    for (const t of v.best.budget) for (const id of t.ids) if (!ids.has(id)) { console.error('unknown budget member:', k, id); bad++; }
  }
}
for (const [k, r] of Object.entries(rotations)) { if (!ids.has(k)) { console.error('rot key', k); bad++; } for (const st of r.steps) if (!ids.has(st[0])) { console.error('rot who', k, st[0]); bad++; } }
for (const m of meta2.teams) for (const id of m.ids) if (!ids.has(id)) { console.error('meta id', id); bad++; }
for (const k of Object.keys(builds)) if (!ids.has(k)) { console.error('unknown build id:', k); bad++; }
for (const [k, ts] of Object.entries(teamsx)) {
  if (!ids.has(k)) { console.error('teamsx key', k); bad++; }
  if (guides[k]) console.error('teamsx for guided char (ignored by page):', k);
  for (const [, ms] of ts) for (const m of ms) {
    const [id, , alts = []] = Array.isArray(m) ? m : [m];
    if (!ids.has(id)) { console.error('teamsx member', k, id); bad++; }
    for (const a of alts) { const aid = Array.isArray(a) ? a[0] : a; if (!ids.has(aid)) { console.error('teamsx alt', k, aid); bad++; } }
  }
}
for (const [k, v] of Object.entries(multi)) {
  if (!ids.has(k)) { console.error('multi key', k); bad++; }
  for (const t of v.teams) for (const sl of t.slots) for (const id of sl) if (!ids.has(id)) { console.error('multi member', k, id); bad++; }
}
for (const k of Object.keys(rotb)) if (!ids.has(k)) { console.error('rotb key', k); bad++; }
for (const [t] of usage.teams) for (const id of t) if (!ids.has(id)) { console.error('usage member', id); bad++; }
if (bad) process.exit(1);

const tpl = fs.readFileSync(R('scripts', 'template.html'), 'utf8');
const meta = { genshinDb: require('genshin-db/package.json').version, built: '2026-11-29' };
const out = tpl
  .replace('__CHARS__', () => JSON.stringify(chars))
  .replace('__GUIDES__', () => JSON.stringify(guides))
  .replace('__META__', () => JSON.stringify(meta))
  .replace('__BUILDS__', () => JSON.stringify(builds))
  .replace('__ROT__', () => JSON.stringify(rotations))
  .replace('__METAT__', () => JSON.stringify(meta2))
  .replace('__TEAMSX__', () => JSON.stringify(teamsx))
  .replace('__MULTI__', () => JSON.stringify(multi))
  .replace('__ROTB__', () => JSON.stringify(rotb))
  .replace('__USAGE__', () => JSON.stringify(usage));
console.log('builds:', Object.keys(builds).length, '| example-team chars:', Object.keys(teamsx).length);
fs.writeFileSync(R('site', 'index.html'), out);

// 사이트(claude.ai 아티팩트)용: 아티팩트는 외부 이미지를 막으므로 site/artifact/icons/<slug>.webp 를 함께 올린다.
// 문서 뼈대(<!DOCTYPE>, <html>, <head>, <body>)는 올릴 때 붙으므로 빼고, 내용만 남긴다.
const iconDir = R('site', 'artifact', 'icons');
if (fs.existsSync(iconDir)) {
  const have = new Set(fs.readdirSync(iconDir));
  const slug = id => id.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const charsA = chars.map(c => ({ ...c, img: have.has(slug(c.id) + '.webp') ? `icons/${slug(c.id)}.webp` : '' }));
  const outA = tpl
    .replace('__CHARS__', () => JSON.stringify(charsA))
    .replace('__GUIDES__', () => JSON.stringify(guides))
    .replace('__META__', () => JSON.stringify(meta))
    .replace('__BUILDS__', () => JSON.stringify(builds))
    .replace('__ROT__', () => JSON.stringify(rotations))
    .replace('__METAT__', () => JSON.stringify(meta2))
    .replace('__TEAMSX__', () => JSON.stringify(teamsx))
  .replace('__MULTI__', () => JSON.stringify(multi))
  .replace('__ROTB__', () => JSON.stringify(rotb))
  .replace('__USAGE__', () => JSON.stringify(usage));
  const head = outA.slice(outA.indexOf('<head>') + 6, outA.indexOf('</head>'))
    .replace(/<meta charset[^>]*>\s*/, '').replace(/<meta name="viewport"[^>]*>\s*/, '')
    .replace(/(<title>[^<]*<\/title>)/, '$1\n<meta name="claude:viewport-fit-sides" content="cover">');
  const body = outA.slice(outA.indexOf('<body>') + 6, outA.lastIndexOf('</body>'));
  fs.writeFileSync(R('site', 'artifact', 'index.html'), head.trim() + '\n' + body.trim() + '\n');
  // GitHub Pages용: 문서 전체(doctype 포함) + 아이콘을 docs/ 에 둔다 (저장소 설정에서 docs 폴더를 공개).
  fs.mkdirSync(R('docs', 'icons'), { recursive: true });
  fs.writeFileSync(R('docs', 'index.html'), outA);
  for (const f of have) fs.copyFileSync(path.join(iconDir, f), R('docs', 'icons', f));
  fs.writeFileSync(R('docs', '.nojekyll'), '');
  console.log('github pages: docs/index.html | icons:', have.size);
  console.log('artifact page: site/artifact/index.html | icons:', charsA.filter(c => c.img).length);
}
console.log('characters:', chars.length, '| guides:', Object.keys(guides).length, '| bytes:', out.length);
