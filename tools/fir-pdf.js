// Estrazione testo dai PDF dei comunicati FIR (Giudice Sportivo) senza librerie esterne.
// Uso: incolla questo file nel browser integrato (javascript_tool) aprendo una pagina dello
// stesso dominio del PDF (www.federugby.it o liguria.federugby.it), poi:
//   const t = await pdfText(url);           // testo, righe separate da \n, pagine da =====PAGE=====
//   sanzSavona(t)                           // righe delle sanzioni che riguardano Savona Rugby
// Funziona con FlateDecode + font con ToUnicode (Type0/Identity-H e font semplici).
window.inflate = async (u8) => {
  try {
    const ds = new DecompressionStream("deflate"); const w = ds.writable.getWriter();
    w.write(u8); w.close(); return new Uint8Array(await new Response(ds.readable).arrayBuffer());
  } catch (e) { return null; }
};
window.pdfText = async (url) => {
  const b = new Uint8Array(await (await fetch(url)).arrayBuffer());
  const s = new TextDecoder("latin1").decode(b);
  const objs = {}; const re = /(\d+)\s+0\s+obj([\s\S]*?)endobj/g; let m;
  while ((m = re.exec(s))) objs[m[1]] = { raw: m[2], start: m.index + m[0].indexOf(m[2]) };
  const dec = async (o) => {
    const i = o.raw.indexOf("stream"); if (i < 0) return null;
    let st = o.start + i + 6; if (s[st] == "\r") st++; if (s[st] == "\n") st++;
    const lm = o.raw.match(/\/Length\s+(\d+)(\s+0\s+R)?/); let len = lm ? +lm[1] : 0;
    if (lm && lm[2]) len = +(objs[lm[1]].raw.trim());
    const data = b.slice(st, st + len);
    return /FlateDecode/.test(o.raw.slice(0, i)) ? await inflate(data) : data;
  };
  // ToUnicode di ogni font
  const cm = {};
  for (const id in objs) {
    const r = objs[id].raw; const tu = r.match(/\/ToUnicode\s+(\d+)\s+0\s+R/);
    if (!(tu && /Font/.test(r))) continue;
    const d = await dec(objs[tu[1]]); if (!d) continue;
    const t = new TextDecoder("latin1").decode(d); const map = {};
    for (const bl of t.match(/beginbfchar[\s\S]*?endbfchar/g) || [])
      for (const x of bl.matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g))
        map[parseInt(x[1], 16)] = String.fromCharCode(...x[2].match(/.{4}/g).map(h => parseInt(h, 16)));
    for (const bl of t.match(/beginbfrange[\s\S]*?endbfrange/g) || [])
      for (const x of bl.matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g)) {
        const a = parseInt(x[1], 16), z = parseInt(x[2], 16), c = parseInt(x[3], 16);
        for (let k = a; k <= z; k++) map[k] = String.fromCharCode(c + k - a);
      }
    cm[id] = { map, w: /Type0/.test(r) ? 4 : 2 };
  }
  // nome risorsa font -> oggetto
  const fname = {};
  for (const id in objs) {
    for (const x of objs[id].raw.matchAll(/\/([A-Za-z]\w*)\s+(\d+)\s+0\s+R/g)) if (cm[x[2]]) fname[x[1]] = x[2];
    const fd = objs[id].raw.match(/\/Font\s+(\d+)\s+0\s+R/);
    if (fd && objs[fd[1]]) for (const x of objs[fd[1]].raw.matchAll(/\/(\w+)\s+(\d+)\s+0\s+R/g)) if (cm[x[2]]) fname[x[1]] = x[2];
  }
  // pagine in ordine
  const pages = []; const root = Object.keys(objs).find(id => /\/Type\s*\/Pages/.test(objs[id].raw) && !/\/Parent/.test(objs[id].raw));
  const walk = id => { const r = objs[id].raw; if (/\/Type\s*\/Page\b/.test(r)) { pages.push(id); return; }
    const k = r.match(/\/Kids\s*\[([^\]]*)\]/); if (k) for (const x of k[1].matchAll(/(\d+)\s+0\s+R/g)) walk(x[1]); };
  if (root) walk(root);
  const out = [];
  for (const p of pages) {
    const c = objs[p].raw.match(/\/Contents\s*(\[[^\]]*\]|\d+\s+0\s+R)/); if (!c) continue;
    for (const ci of [...c[1].matchAll(/(\d+)\s+0\s+R/g)].map(x => x[1])) {
      const d = await dec(objs[ci]); if (!d) continue;
      const t = new TextDecoder("latin1").decode(d); let font = null, line = "", lastY = null;
      for (const tk of t.matchAll(/\/(\S+)\s+[\d.]+\s+Tf|([-\d.]+)\s+([-\d.]+)\s+Td|[-\d.]+\s+[-\d.]+\s+[-\d.]+\s+[-\d.]+\s+([-\d.]+)\s+([-\d.]+)\s+Tm|<([0-9A-Fa-f]*)>\s*Tj|\(((?:[^)\\]|\\.)*)\)\s*Tj|\[((?:[^\]\\]|\\.)*)\]\s*TJ|(T\*|ET)/g)) {
        if (tk[1]) { font = fname[tk[1]]; continue; }
        if (tk[4] !== undefined || tk[2] !== undefined) {
          const y = tk[5] ?? tk[3];
          if (tk[5] !== undefined && lastY !== null && Math.abs(+y - lastY) > 2) { out.push(line); line = ""; }
          if (tk[5] !== undefined) lastY = +y; else if (+tk[3] !== 0) { out.push(line); line = ""; } else line += " ";
          continue;
        }
        if (tk[9]) continue;
        const f = cm[font] || { map: {}, w: 2 }; const parts = [];
        if (tk[6] !== undefined) parts.push(["h", tk[6]]);
        else if (tk[7] !== undefined) parts.push(["l", tk[7]]);
        else for (const x of (tk[8] || "").matchAll(/<([0-9A-Fa-f]*)>|\(((?:[^)\\]|\\.)*)\)|(-?[\d.]+)/g)) {
          if (x[1] !== undefined) parts.push(["h", x[1]]); else if (x[2] !== undefined) parts.push(["l", x[2]]); else if (+x[3] < -200) parts.push(["s"]);
        }
        for (const [k, v] of parts) {
          if (k == "s") { line += " "; continue; }
          if (k == "h") { for (const q of v.match(new RegExp(".{" + f.w + "}", "g")) || []) { const n = parseInt(q, 16); line += f.map[n] ?? String.fromCharCode(n); } }
          else { const raw = v.replace(/\\([()\\])/g, "$1").replace(/\\(\d{3})/g, (a, o) => String.fromCharCode(parseInt(o, 8)));
            for (const ch of raw) { const n = ch.charCodeAt(0); line += f.map[n] ?? ch; } }
        }
      }
      out.push(line);
    }
    out.push("=====PAGE=====");
  }
  return out.filter(x => x.trim()).join("\n");
};
// Sanzioni di Savona: [sezione] NOME, della SAVONA RUGBY ... (gialli = "espulso temporaneamente", rossi = "espulso al")
window.sanzSavona = (t) => {
  const flat = t.replace(/=====PAGE=====/g, " ").replace(/\s+/g, " "); const out = [];
  const re = /(?:della|del)\s+SAVONA RUGBY/gi; let m;
  while ((m = re.exec(flat))) {
    const pre = flat.slice(0, m.index);
    const hdr = (pre.match(/(AMMONIZIONI\s*-?\s*\d*\S*\s*Cartellino Giallo|ILLECITI[A-Z ]{0,60}|SQUALIFICHE|DELIBERA[A-Z ]{0,10})/gi) || []).pop() || "";
    out.push("[" + hdr.trim() + "] " + pre.slice(-60).split(/\s-\s/).pop().trim() + " " + flat.slice(m.index, m.index + 230));
  }
  return out;
};
