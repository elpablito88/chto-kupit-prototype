// Превращает src/template.html (разметка с {{полями}}, <sc-if>, <sc-for>) в функцию на React.createElement
const VOID = new Set(['img', 'input', 'br', 'link']);
const NAMES = { class: 'className', tabindex: 'tabIndex', autocomplete: 'autoComplete', inputmode: 'inputMode', enterkeyhint: 'enterKeyHint', maxlength: 'maxLength', for: 'htmlFor' };
const SVG = new Set(['svg', 'g', 'defs', 'linearGradient', 'clipPath', 'mask']);
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
const dec = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e] ?? m);

function parse(src) {
  const root = { tag: '#', kids: [] }, st = [root], re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)((?:\s+[\w:@-]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'<>=]+))?)*)\s*(\/?)>/g;
  let i = 0, m; const text = (t) => { if (/<[/a-zA-Z]/.test(t)) throw new Error('Не разобран тег: ' + t.slice(0, 200)); if (t) st[st.length - 1].kids.push({ text: t }); };
  while ((m = re.exec(src))) {
    text(src.slice(i, m.index)); i = re.lastIndex;
    if (!m[2]) continue;
    if (m[1]) { const n = st.pop(); if (n.tag !== m[2]) throw new Error(`</${m[2]}> закрывает <${n.tag}> около ${src.slice(m.index - 80, m.index)}`); continue; }
    const at = {}; for (const a of m[3].matchAll(/([\w:@-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>=]+)))?/g)) if (!(a[1] in at)) at[a[1]] = dec(a[2] ?? a[3] ?? a[4] ?? '');
    const n = { tag: m[2], at, kids: [] }; st[st.length - 1].kids.push(n);
    if (!m[4] && !VOID.has(m[2])) st.push(n);
  }
  text(src.slice(i)); if (st.length !== 1) throw new Error('Не закрыт <' + st.at(-1).tag + '>');
  return root.kids;
}
const path = (p, sc) => { p = p.trim(); if (/^(true|false|null)$/.test(p)) return p; const [a, ...r] = p.split('.'); return (sc.includes(a) ? '$' + a : 'v.' + a) + r.map((x) => '?.' + x).join(''); };
// Целое поле отдаёт значение как есть, поле внутри строки приводится к тексту
const val = (s, sc) => { const w = /^\s*\{\{([^}]*)\}\}\s*$/.exec(s); if (w) return path(w[1], sc); if (!s.includes('{{')) return JSON.stringify(s);
  return s.split(/(\{\{[^}]*\}\})/).filter(Boolean).map((x) => x.startsWith('{{') ? `t(${path(x.slice(2, -2), sc)})` : JSON.stringify(x)).join('+'); };
function style(s, sc) {
  const out = new Map(); let d = 0, q = '', c = ''; const parts = [];
  for (const ch of s) { if (q) { if (ch === q) q = ''; } else if (ch === "'" || ch === '"') q = ch; else if (ch === '(') d++; else if (ch === ')') d--; if (ch === ';' && !d && !q) { parts.push(c); c = ''; } else c += ch; } parts.push(c);
  for (const p of parts) { const i = p.indexOf(':'); if (i < 0) { if (p.trim()) throw new Error('Стиль: ' + p); continue; } let k = p.slice(0, i).trim(); if (!k.startsWith('--')) k = camel(k.replace(/^-(webkit|moz)-/, (_, x) => '-' + x + '-')); out.delete(k); out.set(k, val(p.slice(i + 1).trim(), sc)); }
  return '{' + [...out].map(([k, x]) => JSON.stringify(k) + ':' + x).join(',') + '}';
}
function node(n, sc, svg) {
  if ('text' in n) { const s = dec(n.text).replace(/[ \t\r\n]+/g, ' '); if (!s || (s === ' ' && (svg || n.text.includes('\n')))) return ''; return s.split(/(\{\{[^}]*\}\})/).filter(Boolean).map((x) => x.startsWith('{{') ? path(x.slice(2, -2), sc) : JSON.stringify(x)).join(','); }
  const kids = (s2 = sc) => n.kids.map((k) => node(k, s2, svg || SVG.has(n.tag))).filter(Boolean).join(',');
  if (n.tag === 'sc-if') { const k = kids(); return k ? `(${val(n.at.value, sc)})?h(F,null,${k}):null` : ''; }
  if (n.tag === 'sc-for') return `l(${val(n.at.list, sc)},($${n.at.as},i)=>h(F,{key:i},${kids([...sc, n.at.as])}))`;
  const ps = Object.entries(n.at).map(([k, x]) => { const key = NAMES[k] || (/^(aria|data)-/.test(k) || k === 'xmlns' ? k : camel(k)); return JSON.stringify(key) + ':' + (k === 'style' ? style(x, sc) : val(x, sc)); });
  const k = kids(); return `h(${JSON.stringify(n.tag)},${ps.length ? '{' + ps.join(',') + '}' : 'null'}${k ? ',' + k : ''})`;
}
export const compile = (src) => `import { createElement as h, Fragment as F } from 'react';\nconst t = (x) => x ?? '', l = (a, f) => (a || []).map(f);\nexport default (v) => h(F,null,${parse(src).map((n) => node(n, [], false)).filter(Boolean).join(',')});\n`;
