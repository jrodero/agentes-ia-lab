import { createRequire } from "module";
const { chromium } = createRequire(import.meta.url)("playwright");
import fs from "fs";
import path from "path";
import { POSTS } from "./posts.mjs";

const [, , repo, outDir] = process.argv;
const logo = "data:image/png;base64," + fs.readFileSync(path.join(repo, "public/images/mequieroir.png")).toString("base64");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant:wght@600;700&family=Outfit:wght@300;400;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;height:1350px;font-family:'Outfit',sans-serif;color:#e8e4dd;
 background:radial-gradient(circle at 85% 10%,#4a5e75 0%,#3d4f63 35%,#2a3748 100%);position:relative;overflow:hidden}
.wrap{position:absolute;inset:96px 96px 150px 96px;display:flex;flex-direction:column;justify-content:center}
.kicker{font-size:34px;letter-spacing:6px;text-transform:uppercase;color:#c8a96e;font-weight:600;margin-bottom:36px}
h1{font-family:'Cormorant',serif;font-weight:700;font-size:128px;line-height:1.0;color:#fff}
h2{font-family:'Cormorant',serif;font-weight:700;font-size:84px;line-height:1.05;color:#fff;margin-bottom:44px}
.sub{font-size:42px;font-weight:300;margin-top:44px;color:#e8d9be}
.n{font-family:'Cormorant',serif;font-size:200px;line-height:.8;color:#c8a96e;opacity:.9;margin-bottom:30px}
p{font-size:44px;line-height:1.45;font-weight:300}
ul{list-style:none}
li{font-size:46px;font-weight:400;padding:26px 0;border-bottom:1px solid rgba(200,169,110,.35);display:flex;gap:28px}
li::before{content:"✓";color:#c8a96e;font-weight:600}
.lbl{font-size:30px;letter-spacing:5px;text-transform:uppercase;font-weight:600;margin-bottom:14px}
.myth{color:#8fa8be;font-size:52px;text-decoration:line-through;text-decoration-color:rgba(200,169,110,.8);margin-bottom:70px;line-height:1.3}
.real{color:#fff;font-size:56px;line-height:1.35}
.kw{display:inline-block;margin:40px 0 10px;padding:28px 56px;border:3px solid #c8a96e;border-radius:999px;
 font-size:76px;font-weight:600;color:#fff;letter-spacing:3px;background:rgba(200,169,110,.12)}
.foot{position:absolute;left:96px;right:96px;bottom:60px;display:flex;align-items:center;justify-content:space-between;
 font-size:28px;color:#8fa8be;letter-spacing:1px}
.foot img{width:92px;height:92px;border-radius:50%}
.brand{display:flex;align-items:center;gap:22px;color:#e8e4dd;font-size:30px;font-weight:600}
.legal{position:absolute;left:96px;right:96px;bottom:170px;font-size:24px;color:#8fa8be;line-height:1.4}
.swipe{color:#c8a96e}
.bigcta h2{font-size:96px}
`;

function body(s, i, total) {
  let inner = "";
  if (s.type === "cover") inner = `<div class="kicker">${esc(s.kicker)}</div><h1>${esc(s.title)}</h1><div class="sub">${esc(s.sub)}</div>`;
  if (s.type === "point") inner = `<div class="n">${s.n}</div><h2>${esc(s.title)}</h2><p>${esc(s.body)}</p>`;
  if (s.type === "list") inner = `<h2>${esc(s.title)}</h2><ul>${s.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  if (s.type === "myth") inner = `<div class="lbl" style="color:#8fa8be">Mito</div><div class="myth">${esc(s.myth)}</div><div class="lbl" style="color:#c8a96e">Realidad</div><div class="real">${esc(s.real)}</div>`;
  if (s.type === "cta") inner = `<div class="bigcta"><h2>${esc(s.title)}</h2></div><div class="kicker" style="margin:0">Comenta</div><div><span class="kw">${esc(s.keyword)}</span></div><div class="sub">${esc(s.sub)}</div>`;
  const legal = s.type === "cta" ? `<div class="legal">Información orientativa. No prometemos visados ni resultados. Para asesoramiento legal oficial, consulta fuentes gubernamentales o profesionales certificados.</div>` : "";
  const right = i < total ? `<span class="swipe">Desliza →</span>` : `<span>mequieroir.com</span>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="wrap">${inner}</div>${legal}
<div class="foot"><div class="brand"><img src="${logo}">@mequieroir</div><div>${i}/${total} · ${right}</div></div></body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
for (const post of POSTS) {
  const dir = path.join(outDir, post.id);
  fs.mkdirSync(dir, { recursive: true });
  for (const [k, s] of post.slides.entries()) {
    await page.setContent(body(s, k + 1, post.slides.length), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    // Comprobar que nada se sale del área
    const overflow = await page.evaluate(() => { const w = document.querySelector('.wrap'); return w.scrollHeight > w.clientHeight + 2; });
    if (overflow) console.warn(`⚠️ desborde en ${post.id} slide ${k + 1}`);
    await page.screenshot({ path: path.join(dir, `${String(k + 1).padStart(2, "0")}.png`) });
  }
  console.log("ok", post.id);
}
await browser.close();
