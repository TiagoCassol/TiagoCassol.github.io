{
const app = document.getElementById("app");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = s => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const G="#0b2f9e", T="#1f6bff", S="#7fb2ff", A="#d3e4ff", D="#0a0c10", W="#fff";
const svg = x => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${x}</svg>`;
const rep = (n, f) => Array.from({length: n}, (_, i) => f(i)).join("");

/* ---------- ilustrações ---------- */
const raio = (n, x, y, r1, r2, cor, w) => rep(n, i => { const a = i*2*Math.PI/n; return `<path d="M${x+r1*Math.cos(a)} ${y+r1*Math.sin(a)}L${x+r2*Math.cos(a)} ${y+r2*Math.sin(a)}" stroke="${cor}" stroke-width="${w}"/>`; });
const ARTE = {
  quadra: () => svg(`<circle cx="300" cy="80" r="48" fill="${T}"/><path d="M-200 190H600V500H-200Z" fill="${G}"/><path d="M-200 188H600V216H-200Z" fill="${A}"/>
    <g transform="rotate(-28 160 150)"><rect x="147" y="200" width="26" height="90" rx="10" fill="${D}"/><ellipse cx="160" cy="130" rx="72" ry="88" fill="${W}"/><path d="M160 42a72 88 0 0 1 0 176Z" fill="${A}"/><path d="M160 42a72 88 0 0 1 0 176 72 88 0 0 1 0-176" fill="none" stroke="${D}" stroke-width="8"/>${rep(12, i => `<circle cx="${124+(i%4)*24}" cy="${100+Math.floor(i/4)*28}" r="6" fill="${D}"/>`)}</g>
    <circle cx="268" cy="196" r="25" fill="${T}"/><path d="M247 183q22 10 42 0M247 210q22-10 42 0" fill="none" stroke="${D}" stroke-width="4"/>`),
  cabide: () => svg(`<path d="M-200 50H600" stroke="${S}" stroke-width="10"/>${[60,200,340].map((x, i) => `<g transform="translate(${x} 50)"><path d="M0 40V14a13 13 0 1 1 13-13" fill="none" stroke="${W}" stroke-width="5"/><path d="M-22 48L-62 78-48 126-34 118V232H34V118L48 126 62 78 22 48Q0 68-22 48Z" fill="${[A,T,S][i]}"/><path d="M0 60V232H34V118L48 126 62 78 22 48Q12 58 0 60Z" fill="${D}" opacity=".14"/>${i==1 ? rep(4, k => `<path d="M-34 ${130+k*26}H34" stroke="${W}" stroke-width="9"/>`) : rep(4, k => `<circle cy="${98+k*34}" r="4" fill="${D}"/>`)}</g>`).join("")}`),
  carro: () => svg(`<circle cx="200" cy="140" r="104" fill="${S}"/><path d="M-200 236H600V500H-200Z" fill="${D}"/>${rep(8, i => `<rect x="${-180+i*100}" y="266" width="54" height="7" fill="${W}"/>`)}<path d="M52 226V184Q54 164 84 160L122 152 158 108Q164 102 174 102H252Q262 102 270 110L306 152 336 160Q352 166 352 188V226Z" fill="${G}"/><path d="M142 152L170 118H202V152ZM214 152V118H250L282 152Z" fill="${A}"/><path d="M52 196H352V226H52Z" fill="${D}" opacity=".25"/><circle cx="344" cy="182" r="8" fill="${S}"/>${[120,288].map(x => `<circle cx="${x}" cy="226" r="33" fill="${D}" stroke="${W}" stroke-width="5"/><circle cx="${x}" cy="226" r="13" fill="${W}"/>`).join("")}`),
  letras: () => svg([["C","O","D","E"],["J","O","G","O"],["T","E","R","M"]].map((l, y) => l.map((c, x) => { const f = [[G,G,W,S],[W,S,T,G],[S,G,W,T]][y][x]; return `<rect x="${64+x*70}" y="${46+y*70}" width="62" height="62" fill="${f}"/><text x="${95+x*70}" y="${89+y*70}" text-anchor="middle" font-family="JetBrains Mono,sans-serif" font-weight="700" font-size="36" fill="${f==G ? W : D}">${c}</text>`; }).join("")).join("")),
  moeda: () => svg(`<circle cx="92" cy="206" r="62" fill="${T}"/>${raio(36,92,206,52,60,D,2)}<text x="92" y="222" text-anchor="middle" font-family="JetBrains Mono,sans-serif" font-weight="700" font-size="46" fill="${D}">25</text><circle cx="214" cy="142" r="104" fill="${S}"/>${raio(60,214,142,90,101,D,2.5)}<circle cx="214" cy="142" r="66" fill="${A}"/><text x="214" y="180" text-anchor="middle" font-family="JetBrains Mono,sans-serif" font-weight="700" font-size="106" fill="${D}">1</text><path d="M96 60V24H132M296 24H332V60M332 224V260H296M132 260H96" fill="none" stroke="${W}" stroke-width="8"/>`),
  balao: () => svg(`<path d="M50 50H282V186H140L92 230V186H50Z" fill="${G}"/>${[110,166,222].map(x => `<circle cx="${x}" cy="118" r="17" fill="${W}"/>`).join("")}<path d="M176 130H356V240H330V276L288 240H176Z" fill="${T}"/><path d="M204 164H328M204 188H328M204 212H280" stroke="${W}" stroke-width="10"/>`),
  pet: () => svg(`<path d="M200 12C290 12 318 110 318 172S268 292 200 292 82 234 82 172 110 12 200 12Z" fill="${T}"/><path d="M200 12C290 12 318 110 318 172S268 292 200 292Q300 220 270 110 250 30 200 12Z" fill="${D}" opacity=".15"/><rect x="128" y="78" width="144" height="122" rx="12" fill="${D}"/><rect x="138" y="88" width="124" height="102" fill="${A}"/>${["..XX....XX..",".XXXXXXXXXX.",".XX.XXXX.XX.",".XXXXXXXXXX.",".XXX.XX.XXX.",".XXXX..XXXX.","..XXXXXXXX..","..XX....XX.."].map((r, y) => [...r].map((c, x) => c=="X" ? `<rect x="${152+x*8}" y="${106+y*8}" width="8.4" height="8.4" fill="${D}"/>` : "").join("")).join("")}${[150,200,250].map((x, i) => `<circle cx="${x}" cy="${i==1 ? 246 : 234}" r="14" fill="${S}"/>`).join("")}`),
  livros: () => svg(`<path d="M-200 244H600V262H-200Z" fill="${D}"/>${[[-150,46,180,A],[-100,58,200,G],[-38,40,160,W],[6,44,184,S],[54,52,204,G],[110,36,158,W],[150,58,188,A],[212,40,212,D],[256,48,170,S]].map(([x,w,h,c]) => `<rect x="${x+20}" y="${244-h}" width="${w-3}" height="${h}" fill="${c}"/><path d="M${x+20} ${244-h+24}h${w-3}M${x+20} 214h${w-3}" stroke="${T}" stroke-width="7"/>`).join("")}<g transform="rotate(14 350 244)"><rect x="336" y="70" width="46" height="174" fill="${G}"/><path d="M336 96h46" stroke="${S}" stroke-width="8"/></g>`)
};

ARTE.janela = () => svg(`<rect x="56" y="46" width="288" height="208" fill="${W}"/><path d="M56 46H344V86H56Z" fill="${D}"/>${[T,S,A].map((c, i) => `<circle cx="${78+i*24}" cy="66" r="7" fill="${c}"/>`).join("")}<rect x="76" y="106" width="130" height="128" fill="${G}"/><circle cx="168" cy="140" r="17" fill="${S}"/><path d="M76 234L116 170 146 206 166 186 206 234Z" fill="${T}"/><path d="M226 120H324M226 148H324M226 176H296" stroke="${D}" stroke-width="9"/><rect x="226" y="200" width="70" height="34" fill="${T}"/>`);
ARTE.terminal = () => svg(`<rect x="66" y="40" width="268" height="178" fill="${D}"/><rect x="82" y="56" width="236" height="146" fill="${G}"/><path d="M106 84l32 28-32 28M154 142H214" fill="none" stroke="${W}" stroke-width="12"/><rect x="226" y="132" width="20" height="20" fill="${S}"/><path d="M174 218H226V248H280V268H120V248H174Z" fill="${T}"/>`);
ARTE.caderno = () => svg(`<g transform="rotate(-7 200 150)"><rect x="104" y="30" width="196" height="240" fill="${D}" opacity=".25" transform="translate(12 12)"/><rect x="104" y="30" width="196" height="240" fill="${W}"/><path d="M104 30H140V270H104Z" fill="${G}"/>${rep(8, i => `<circle cx="122" cy="${50+i*29}" r="7" fill="${S}"/>`)}${rep(6, i => `<path d="M160 ${76+i*30}H${i%3==2 ? 230 : 280}" stroke="${G}" stroke-width="7"/>`)}</g><g transform="rotate(32 310 190)"><rect x="296" y="90" width="28" height="140" fill="${S}"/><path d="M296 230H324L310 264Z" fill="${W}"/><path d="M305 251H315L310 264Z" fill="${D}"/></g>`);

/* ---------- dados ---------- */
const montar = lista => [...lista.filter(r => !OCULTOS.includes(r.name) && !r.fork), ...EXTRAS].map(r => {
  const d = DESTAQUES[r.name];
  return {nome: r.name, d, titulo: d?.titulo || r.name.replace(/[_-]+/g, " "), lang: r.language, cat: CATEGORIA_DE[r.name] || (LINGUAGENS_WEB.includes(r.language) ? "web" : r.language ? "programas" : "estudos"), data: (r.pushed_at || "").slice(0, 10),
    texto: d?.texto || r.description || TEXTOS[r.name] || "Código disponível no GitHub.",
    url: r.url && EXTRAS.includes(r) ? r.url : `https://github.com/${USUARIO}/${encodeURIComponent(r.name)}`};
}).sort((a, b) => b.data.localeCompare(a.data));
let repos = montar(COPIA), aoVivo = false;

async function atualizar() {
  try {
    let lista;
    try { lista = JSON.parse(sessionStorage.getItem("repos")); } catch {}
    if (!lista) {
      lista = [];
      for (let p = 1, lote; p === 1 || lote.length === 100; p++) {
        const r = await fetch(`https://api.github.com/users/${USUARIO}/repos?per_page=100&page=${p}`);
        if (!r.ok) throw new Error(r.status);
        lote = await r.json();
        lista.push(...lote.map(({name, language, pushed_at, description, fork}) => ({name, language, pushed_at, description, fork})));
      }
      try { sessionStorage.setItem("repos", JSON.stringify(lista)); } catch {}
    }
    repos = montar(lista); aoVivo = true;
    if (rota()[0] === "projetos" && document.getElementById("lista")) { capas(); filtrar(); } else if (rota()[0] !== "projetos") desenhar();
  } catch { /* segue com a cópia de dados.js */ }
}
const mes = d => { const [a, m] = d.split("-"); return a ? `${["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"][m-1]} ${a}` : ""; };
const links = CONTATOS.filter(c => /^(https:|mailto:|tel:)/.test(c.url));
const abre = c => `href="${esc(c.url)}"${c.url.startsWith("https:") ? ' target="_blank" rel="noopener"' : ""}`;
const PDF = "portfolio-tiago-cassol.pdf";
const linha = r => `<li><a href="#/projeto/${encodeURIComponent(r.nome)}"><h3>${esc(r.titulo)}</h3><p>${esc(r.texto)}</p><span>${esc(r.lang || "Documentos")}</span><span>${mes(r.data)}</span></a></li>`;

const principais = PRINCIPAIS.filter(n => DESTAQUES[n]).map(n => [n, DESTAQUES[n]]);
const inteira = d => ARTE[d.arte]().replace("slice", "meet");

/* ---------- páginas ---------- */
function inicio() {
  return `<section class="band hero"><h1>Oi, eu sou Tiago Cassol. Faço sites e sistemas.</h1><div><p>Desenvolvo aplicações web, do front-end ao banco de dados. Estes são os trabalhos que melhor mostram o que eu faço.</p><div class="btns"><a class="btn" href="#/projetos">Ver todos os ${repos.length} projetos</a><a class="btn alt" href="${PDF}" download>Baixar em PDF</a></div></div></section>
  <section class="wall" aria-label="Projetos em destaque">${principais.map(([n, d]) => `<a class="tile" style="--c:${d.c};--t:${d.t}" href="#/projeto/${n}">${inteira(d)}<div><h3>${esc(d.titulo)}</h3><span>${esc(d.tec)}</span></div></a>`).join("")}</section>
  <section class="band cols"><h2>Quem faz</h2><div class="apres">${APRESENTACAO.map(p => `<p>${esc(p)}</p>`).join("")}<a href="#/sobre">Conheça minha trajetória</a></div></section>
  <section class="band" style="padding-top:0"><div class="sec"><h2>Atualizados por último</h2><a href="#/projetos">Todos os projetos</a></div><ul class="list">${repos.slice(0, 5).map(linha).join("")}</ul></section>`;
}
let busca = "", filtro = "";
function projetos() {
  return `<section class="band"><h1>Projetos</h1><div class="tools"><div><label for="q">Buscar projeto</label><input id="q" type="search" value="${esc(busca)}" autocomplete="off"></div></div><div class="capas" id="capas" role="group" aria-label="Filtrar por categoria"></div><p class="note" id="total" role="status"></p><ul class="list" id="lista"></ul><p class="note" id="fonte"></p></section>`;
}
function capas() {
  document.getElementById("capas").innerHTML = Object.entries(CATEGORIAS).map(([k, c]) => `<button type="button" class="tile" data-c="${k}" style="--c:${c.c};--t:${c.t}" aria-pressed="${k === filtro}">${ARTE[c.arte]()}<div><h3>${c.nome}</h3><span>${repos.filter(r => r.cat === k).length} projetos</span></div></button>`).join("");
}
function filtrar() {
  const q = norm(busca).trim();
  const v = repos.filter(r => (!filtro || r.cat === filtro) && norm(`${r.nome} ${r.titulo} ${r.texto} ${r.lang} ${r.d?.tec}`).includes(q));
  document.getElementById("lista").innerHTML = v.map(linha).join("");
  document.getElementById("total").textContent = v.length ? `${v.length} ${v.length === 1 ? "projeto" : "projetos"}` : "Nenhum projeto encontrado. Tente outra busca ou categoria.";
  document.getElementById("fonte").textContent = aoVivo ? "Lista atualizada direto do GitHub." : "";
}
function projeto(nome) {
  const r = repos.find(x => x.nome === nome);
  if (!r) return nada();
  const d = r.d || {c: "#d3e4ff", t: "#0a0c10"}, site = SITES[r.nome];
  const i = repos.indexOf(r), prox = repos[(i + 1) % repos.length];
  const arte = d.arte ? ARTE[d.arte]() : svg(`<path d="M150 80L80 150l70 70M250 80l70 70-70 70M222 60l-44 180" fill="none" stroke="${G}" stroke-width="22"/>`);
  return `<article><div class="proj" style="--c:${d.c};--t:${d.t}"><div class="arte">${arte}<span>Tiago Cassol</span></div><div class="band"><a class="back" href="#/projetos">Voltar aos projetos</a><h1>${esc(r.titulo)}</h1><p>${esc(r.texto)}</p><div class="btns"><a class="btn" href="${esc(r.url)}" target="_blank" rel="noopener">Ver código no GitHub</a>${site ? `<a class="btn" href="${site}" target="_blank" rel="noopener">Abrir site</a>` : ""}</div></div></div>
  <section class="band cols">${d.itens ? `<div><h2>O que tem no projeto</h2><ul class="feat">${d.itens.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}<div><h2>Ficha</h2><dl><dt>Tecnologias</dt><dd>${esc(d.tec || r.lang || "Documentos")}</dd><dt>Atualizado</dt><dd>${mes(r.data)}</dd><dt>Repositório</dt><dd style="overflow-wrap:anywhere">${esc(r.nome)}</dd><dt>Próximo</dt><dd><a href="#/projeto/${encodeURIComponent(prox.nome)}">${esc(prox.titulo)}</a></dd></dl></div></section></article>`;
}
const cv = (t, l) => `<div><h2>${t}</h2><ul class="cv">${l.map(([a, b, c]) => `<li><h3>${esc(a)}</h3><b>${esc(b)}</b><p>${esc(c)}</p></li>`).join("")}</ul></div>`;
const habilidades = () => `<h2>Habilidades</h2><dl>${HABILIDADES.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>`;
function sobre() {
  const n = {};
  repos.forEach(r => { if (r.lang) n[r.lang] = (n[r.lang] || 0) + 1; });
  const b = Object.entries(n).sort((x, y) => y[1] - x[1]), max = b[0]?.[1] || 1;
  const anos = [["2021","Primeiros projetos em Java, no Senac."],["2022","Cadastros, interfaces gráficas e bancos de dados com Java e o padrão DAO."],["2024","Web com PHP, Laravel e JavaScript, APIs REST e visão computacional em Python."],["2025","Aplicações em React e TypeScript."],["2026","Sistema de reservas com C# e Vue, organizado em camadas e com testes."]];
  return `<section class="band"><h1>Do suporte ao código</h1><div class="apres" style="margin-top:16px">${APRESENTACAO.map(p => `<p>${esc(p)}</p>`).join("")}</div><div class="btns"><a class="btn" href="#/contato">Falar comigo</a><a class="btn alt" href="${PDF}" download>Baixar portfólio em PDF</a></div></section>
  <section class="band cols" style="padding-top:0">${cv("Experiência", EXPERIENCIA)}${cv("Formação", FORMACAO)}</section>
  <section class="band" style="padding-top:0">${habilidades()}</section>
  <section class="band cols" style="padding-top:0"><div><h2 style="margin-bottom:20px">Meu caminho</h2><ol class="path">${anos.map(([a, t]) => `<li><b>${a}</b><p>${t}</p></li>`).join("")}</ol></div><div><h2 style="margin-bottom:20px">Projetos por linguagem principal</h2>${b.map(([l, q]) => `<div class="bar"><span>${esc(l)}</span><div><i style="width:${q/max*100}%"></i></div><b>${q}</b></div>`).join("")}</div></section>`;
}
function contato() {
  return `<section class="band"><h1>Vamos conversar</h1><p style="margin:16px 0 28px;font-size:17px">Para falar sobre um projeto, uma vaga ou uma ideia, use um destes canais.</p><ul class="list contatos">${links.map(c => `<li><a ${abre(c)}><h3>${esc(c.nome)}</h3><p>${esc(c.texto)}</p></a></li>`).join("")}<li><a href="${PDF}" download><h3>Portfólio em PDF</h3><p>Versão para baixar e enviar em anexo</p></a></li></ul></section>`;
}
// Rota #/pdf: páginas A4 usadas para gerar o PDF (Ctrl+P também funciona).
function paginasPdf() {
  const ds = principais, pares = ds.map(d => [d]);
  return `<section class="pg capa"><div><h1 style="margin:0"><img src="logo/logo-preto.svg" alt="Tiago Cassol"></h1><p>Portfólio de sites e sistemas</p></div><div class="mini">${ds.map(([, d]) => `<div style="background:${d.c}">${inteira(d)}</div>`).join("")}</div></section>
  ${pares.map(p => `<section class="pg">${p.map(([n, d]) => { const u = repos.find(r => r.nome === n)?.url || `https://github.com/${USUARIO}/${n}`; return `<article class="ficha"><div style="background:${d.c}">${inteira(d)}</div><h2>${esc(d.titulo)}</h2><p>${esc(d.texto)}</p><ul class="feat">${d.itens.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p><b>${esc(d.tec)}</b></p><a href="${esc(u)}">${esc(u.replace("https://", ""))}</a></article>`; }).join("")}</section>`).join("")}
  <section class="pg fim"><h2>Quem faz</h2><div class="apres">${APRESENTACAO.map(p => `<p>${esc(p)}</p>`).join("")}</div><div class="cols">${cv("Experiência", EXPERIENCIA)}${cv("Formação", FORMACAO)}</div>${habilidades()}<h2>Contato</h2><dl>${links.map(c => `<dt>${esc(c.nome)}</dt><dd><a href="${esc(c.url)}">${esc(c.texto)}</a></dd>`).join("")}</dl></section>`;
}
const nada = () => `<section class="band"><h1>Página não encontrada</h1><div class="btns"><a class="btn" href="#/">Voltar ao início</a></div></section>`;

/* ---------- rotas ---------- */
function rota() {
  try { return location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent); } catch { return ["?"]; }
}
function desenhar() {
  const [p, x] = rota();
  app.innerHTML = p === "" ? inicio() : p === "projetos" ? projetos() : p === "projeto" ? projeto(x) : p === "sobre" ? sobre() : p === "contato" ? contato() : p === "pdf" ? paginasPdf() : nada();
  document.body.classList.toggle("pdf", p === "pdf");
  if (p === "projetos") { capas(); filtrar(); }
  document.title = p === "" || p === "pdf" ? "Tiago Cassol" : `${app.querySelector("h1").textContent} | Tiago Cassol`;
  document.querySelectorAll("[data-nav]").forEach(a => a.dataset.nav === p || (p === "projeto" && a.dataset.nav === "projetos") ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
}
addEventListener("hashchange", () => { desenhar(); scrollTo(0, 0); app.focus({preventScroll: true}); });
app.addEventListener("input", e => { if (e.target.id === "q") { busca = e.target.value; filtrar(); } });
app.addEventListener("click", e => {
  const b = e.target.closest("[data-c]");
  if (!b) return;
  filtro = filtro === b.dataset.c ? "" : b.dataset.c;
  app.querySelectorAll("[data-c]").forEach(x => x.setAttribute("aria-pressed", x.dataset.c === filtro));
  filtrar();
});
document.getElementById("rodape").innerHTML = links.map(c => `<a class="btn light" ${abre(c)}>${esc(c.nome)}</a>`).join("");
desenhar();
atualizar();
}
