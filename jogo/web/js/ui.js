// Utilidades de interface, API e componentes reutilizáveis.
'use strict';

const API = {
  token: localStorage.getItem('jc_token'),
  async req(metodo, url, corpo) {
    const r = await fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (API.token || '') },
      body: corpo ? JSON.stringify(corpo) : undefined,
    });
    const d = await r.json().catch(() => ({}));
    if (r.status === 401) { sair(); throw new Error('Sessão expirada. Entre novamente.'); }
    if (!r.ok) throw new Error(d.erro || d.detail || 'Erro no servidor.');
    return d;
  },
};

const G = { dados: null, est: null, tela: 'personagem', offset: 0, luta: null };

const agora = () => Date.now() / 1000 + G.offset;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => Math.round(n).toLocaleString('pt-BR');
const $ = (s, el = document) => el.querySelector(s);

function fmtT(seg) {
  seg = Math.max(0, Math.ceil(seg));
  const h = Math.floor(seg / 3600), m = Math.floor((seg % 3600) / 60), s = seg % 60;
  return h ? `${h}h ${String(m).padStart(2, '0')}m` : m ? `${m}m ${String(s).padStart(2, '0')}s` : `${s}s`;
}

// minutos "de jogo" -> texto, avisando quando está no modo teste
function fmtMin(min) {
  const esc_ = G.dados.escala;
  const real = min >= 60 ? `${+(min / 60).toFixed(1)}h` : `${min} min`;
  return esc_ === 1 ? real : `${real} <span class="fraco pequeno">(teste: ${fmtT(min * 60 / esc_)})</span>`;
}

function aviso(msg, erro = false) {
  const d = document.createElement('div');
  d.className = 'aviso' + (erro ? ' erro' : '');
  d.textContent = msg;
  $('#avisos').appendChild(d);
  setTimeout(() => d.remove(), erro ? 5000 : 3500);
}

function modal(html) {
  fecharModal();
  const m = document.createElement('div');
  m.id = 'modal';
  m.innerHTML = `<div class="painel">${html}<div class="linha mt" style="justify-content:flex-end"><button data-a="fechar-modal">Fechar</button></div></div>`;
  m.addEventListener('click', (e) => { if (e.target === m) fecharModal(); });
  document.body.appendChild(m);
}
function fecharModal() { $('#modal')?.remove(); }

// ícones simples em SVG (sem dependências)
const IC = {
  ouro: '<svg class="ic" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#b8902f" stroke="#5a4012"/><circle cx="10" cy="10" r="5" fill="none" stroke="#e8c870" stroke-width="1.2"/></svg>',
  lagrima: '<svg class="ic" viewBox="0 0 20 20"><path d="M10 2 C10 2 4 10 4 13 a6 6 0 0 0 12 0 C16 10 10 2 10 2z" fill="#c22020" stroke="#4a0808"/><ellipse cx="8" cy="12" rx="1.5" ry="2.5" fill="#ff8a7a" opacity=".6"/></svg>',
  folego: '<svg class="ic" viewBox="0 0 20 20"><path d="M3 7 q7 -4 14 0 M3 11 q7 -4 14 0 M5 15 q5 -3 10 0" fill="none" stroke="#8fbf6f" stroke-width="2" stroke-linecap="round"/></svg>',
  honra: '<svg class="ic" viewBox="0 0 20 20"><path d="M10 2 L17 5 V10 C17 14 14 17 10 18 C6 17 3 14 3 10 V5z" fill="#3a2a20" stroke="#c9a45c"/><path d="M7 9 l3 3 l3 -5" stroke="#c9a45c" stroke-width="1.6" fill="none"/></svg>',
};

// ---------- ícones de traço (24x24) ----------
const P = {
  personagem: 'M12 3a5 5 0 0 1 5 5v2H7V8a5 5 0 0 1 5-5zM5 21c0-4 3-7 7-7s7 3 7 7',
  missoes: 'M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 0-2-2h3zM10 9h6M10 13h6M10 17h3',
  trabalho: 'M14 4l6 6-3 3-6-6zM12 10l-8 8 2 2 8-8',
  roteiro: 'M4 6h2M4 12h2M4 18h2M9 6h11M9 12h11M9 18h11',
  duelos: 'M4 4l9 9M20 4l-9 9M7 14l-3 3 3 3 3-3M17 14l3 3-3 3-3-3',
  arena: 'M3 20h18M5 20v-9M19 20v-9M9 20v-6M15 20v-6M3 10l9-6 9 6z',
  ferreiro: 'M3 8h13a4 4 0 0 1-4 4H8l-1 3h10M6 15l-2 5h15l-2-5M16 8h5',
  mercado: 'M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z',
  cronica: 'M5 5a2 2 0 0 1 2-2h12v16H7a2 2 0 0 0-2 2zM5 21V5M9 7h6',
  ranking: 'M4 8l4 4 4-7 4 7 4-4-2 11H6z',
  arma: 'M14 4h6v6L9 21l-3-3zM5 14l5 5M3 21l3-3',
  elmo: 'M5 16a7 7 0 0 1 14 0v4H5zM12 9v11M8 15h8',
  armadura: 'M7 4l5 2 5-2 3 4-3 3v9H7v-9L4 8z',
  luvas: 'M7 21v-7l-2-4 2-1 2 3V5h2v6V4h2v7V5h2v7l2-3 2 1-3 6v5z',
  botas: 'M8 3h5v10l6 3v5H6v-4l2-4z',
  amuleto: 'M6 3l6 7 6-7M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  anel: 'M12 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM9 6l3-3 3 3-3 3z',
  cabeca: 'M12 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM8 21h8M12 13v8',
  tronco: 'M6 4h12l-1 16H7zM9 9h6M9 13h6',
  pernas: 'M8 3h8l-1 18h-2l-1-10-1 10H9z',
};
const icone = (nome, extra = '') => `<svg viewBox="0 0 24 24" ${extra}><path d="${P[nome]}"/></svg>`;
const LOGO = '<svg viewBox="0 0 40 40"><defs><radialGradient id="lg"><stop offset=".55" stop-color="#ff3b3b" stop-opacity="0"/><stop offset=".66" stop-color="#ff4d4d"/><stop offset="1" stop-color="#ff4d4d" stop-opacity="0"/></radialGradient></defs><circle cx="20" cy="20" r="19" fill="url(#lg)"/><circle cx="20" cy="20" r="11" fill="#0a0709"/><path d="M17 13l5 7-4 2 5 7" stroke="#ff5a3a" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

// ---------- artes (imagens do Gemini em web/img, quando existirem) ----------
const slug = (t) => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const arte = (chave) => (G.dados && G.dados.artes && chave && G.dados.artes[chave]) || null;

// ---------- retratos por classe ----------
// figura = silhueta base; cores = [fundo, luz]
const FIGURA = {
  recruta: 'recruta', guerreiro: 'guerreiro', barbaro: 'guerreiro', paladino: 'guerreiro',
  arqueiro: 'arqueiro', patrulheiro: 'arqueiro', atirador: 'arqueiro',
  mago: 'mago', elementalista: 'mago', necromante: 'mago',
  assassino: 'assassino', lamina: 'assassino', envenenador: 'assassino', monstro: 'monstro',
};
const CORES = {
  recruta: ['#3a2a22', '#e0a060'], guerreiro: ['#6e1016', '#ff6a3d'], barbaro: ['#5a1a0a', '#ff8a2a'], paladino: ['#4a3a14', '#ffe08a'],
  arqueiro: ['#1f3328', '#e3bb6c'], patrulheiro: ['#183a1c', '#9ee070'], atirador: ['#1c2838', '#9cc4ff'],
  mago: ['#341a55', '#c47dff'], elementalista: ['#123048', '#5fd0ff'], necromante: ['#14301e', '#7dff9a'],
  assassino: ['#1a1418', '#c0c0c8'], lamina: ['#200a14', '#ff3d6a'], envenenador: ['#1e2a0a', '#b8ff3d'],
  monstro: ['#3a0b0b', '#ff3b3b'],
};
const CORPO = {
  recruta: `<path d="M150 186c-28 0-46 9-56 22l-34 16c-20 10-28 38-30 76l-6 100h252l-6-100c-2-38-10-66-30-76l-34-16c-10-13-28-22-56-22z"/>
    <path d="M128 156c0-17 9-29 22-29s22 12 22 29-9 31-22 31-22-14-22-31z"/><path d="M118 136q32-22 64 0l-4 8h-56z"/>
    <path d="M224 120v200M214 120l10-22 10 22" stroke-width="5"/>`,
  guerreiro: `<polygon points="176,236 196,244 270,46 250,38"/><rect x="160" y="236" width="42" height="9" transform="rotate(20 181 240)"/>
    <path d="M150 182c-30 0-48 10-58 24l-40 18c-22 12-30 40-32 80l-6 96h272l-6-96c-2-40-10-68-32-80l-40-18c-10-14-28-24-58-24z"/>
    <ellipse cx="84" cy="224" rx="40" ry="22"/><ellipse cx="216" cy="224" rx="40" ry="22"/>
    <path d="M126 150c0-18 10-30 24-30s24 12 24 30-10 32-24 32-24-14-24-32z"/>`,
  arqueiro: `<path d="M150 186c-26 0-42 8-52 20l-30 14c-20 10-28 36-30 74l-8 106h240l-8-106c-2-38-10-64-30-74l-30-14c-10-12-26-20-52-20z"/>
    <path d="M128 158c0-16 9-28 22-28s22 12 22 28-9 30-22 30-22-14-22-30z"/>
    <ellipse cx="150" cy="138" rx="76" ry="13"/><path d="M116 138c2-34 66-34 68 0z"/>
    <path d="M232 110q46 110 0 220M232 110v220" stroke-width="4"/><path d="M118 200l32 40 32-40"/>`,
  mago: `<path d="M150 198c-34 2-56 18-68 44L44 400h212l-38-158c-12-26-34-42-68-44z"/>
    <path d="M150 108c-34 0-46 30-44 62 2 22 18 32 44 34 26-2 42-12 44-34 2-32-10-62-44-62z"/>
    <ellipse cx="150" cy="166" rx="22" ry="26" fill="#000" stroke="none"/>
    <line x1="238" y1="96" x2="226" y2="400" stroke-width="7" stroke="#2a1f24" stroke-opacity="1"/>`,
  assassino: `<path d="M150 190c-26 0-40 10-50 24l-34 20c-16 12-22 34-24 66l-6 100h228l-6-100c-2-32-8-54-24-66l-34-20c-10-14-24-24-50-24z"/>
    <path d="M150 112c-30 0-42 26-40 56 2 22 16 32 40 34 24-2 38-12 40-34 2-30-10-56-40-56z"/>
    <path d="M124 170h52v14h-52z" fill="#000" stroke="none"/>
    <path d="M70 300l-30-70M230 300l30-70" stroke-width="5"/>`,
  monstro: `<path d="M150 176c-44 0-74 22-88 54L24 400h252l-38-170c-14-32-44-54-88-54z"/>
    <path d="M116 156c0-26 15-44 34-44s34 18 34 44-15 36-34 36-34-10-34-36z"/>
    <path d="M120 128l-34-46 12 52M180 128l34-46-12 52M70 260l-30 60M230 260l30 60"/>`,
};
const OLHOS = {
  recruta: [[143, 158]], guerreiro: [[140, 152]], arqueiro: [[142, 160]], mago: [[142, 164], [158, 164]],
  assassino: [[140, 162], [160, 162]], monstro: [[138, 156], [162, 156]],
};
const EXTRA = {
  barbaro: '<path d="M126 132l-26-30 10 34M174 132l26-30-10 34"/>',
  paladino: (luz) => `<circle cx="150" cy="150" r="40" fill="none" stroke="${luz}" stroke-opacity=".7" stroke-width="3"/><path d="M40 250h60v90q-30 20-60 0z" />`,
  necromante: (luz) => `<circle cx="239" cy="90" r="9" fill="none" stroke="${luz}"/><path d="M233 94h12" stroke="${luz}"/>`,
  elementalista: (luz) => `<path d="M60 120l14 20-10 4 16 24" stroke="${luz}" stroke-width="3" fill="none"/>`,
};

// Cabelo/barba do desenho reserva (quando ainda não há imagem). Coordenadas relativas ao centro da cabeça.
const CABECA = { recruta: [150, 157], guerreiro: [150, 151], arqueiro: [150, 159], mago: [150, 160], assassino: [150, 160] };
const CABELO = {
  m1: '',
  m2: '<path d="M-18 12q18 30 36 0v12q-18 26-36 0z"/>',
  m3: '<path d="M-5 -30l5-18 5 18z"/><path d="M-20 4l-6 10M20 4l6 10" stroke-width="3"/>',
  f1: '<path d="M-24 -10q-8 44-4 74l11-4q-5-32 0-60zM24 -10q8 44 4 74l-11-4q5-32 0-60z"/>',
  f2: '<path d="M-9 -38a9 9 0 1 0 18 0a9 9 0 1 0-18 0z"/><path d="M-22 -8q-4 20 0 30l6-2q-2-14 0-26z"/>',
  f3: '<path d="M18 -8q14 34 2 76l8 3q14-40 0-80z"/><path d="M26 30l6 4M24 46l6 4" stroke-width="2"/>',
};

// Imagem do jogador: tenta a combinação exata e vai afrouxando até o retrato da classe.
function chaveJogador(classe, ap) {
  if (!ap) return `retratos/${classe}`;
  const s = ap.sexo || 'm', r = ap.rosto || 1, e = ap.estilo || 'a';
  const tentativas = [`${classe}-${s}${r}${e}`, `${classe}-${s}${r}a`, `${classe}-${s}${r}`, `${classe}-${s}1a`, `${classe}-${s}1`, classe];
  return 'retratos/' + (tentativas.find((t) => arte('retratos/' + t)) || classe);
}

// Inimigos podem ter variações: <nome>.png, <nome>-2.png, <nome>-3.png. A escolha é fixa por missão (semente).
function arteVar(base, semente = '') {
  const opcoes = [base, base + '-2', base + '-3'].filter((k) => arte(k));
  if (!opcoes.length) return base;
  let h = 0;
  for (const ch of String(semente)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return opcoes[h % opcoes.length];
}

let _uid = 0;
function retrato(classe, nome = '', chaveArte = null, ap = null) {
  const img = arte(chaveArte || chaveJogador(classe, ap));
  if (img) return `<img src="${img}" alt="${esc(nome)}" style="width:100%;height:100%;object-fit:cover;display:block">`;
  const u = 'r' + (++_uid);
  const fig = FIGURA[classe] || 'monstro';
  const [c1, luz] = CORES[classe] || CORES.monstro;
  const extra = typeof EXTRA[classe] === 'function' ? EXTRA[classe](luz) : (EXTRA[classe] || '');
  const olhos = (OLHOS[fig] || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${luz}" filter="url(#${u}b)"/><circle cx="${x}" cy="${y}" r="1.3" fill="#fff"/>`).join('');
  const orbe = fig === 'mago' ? `<circle cx="239" cy="90" r="14" fill="${luz}" filter="url(#${u}b)"/><circle cx="239" cy="90" r="6" fill="#fff"/>` : '';
  return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Retrato de ${esc(nome)}">
    <defs>
      <linearGradient id="${u}c" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".8" stop-color="#0a080b"/></linearGradient>
      <radialGradient id="${u}e"><stop offset=".56" stop-color="${luz}" stop-opacity="0"/><stop offset=".63" stop-color="${luz}" stop-opacity=".9"/><stop offset="1" stop-color="${luz}" stop-opacity="0"/></radialGradient>
      <linearGradient id="${u}f" x2="0" y2="1"><stop offset="0" stop-color="#0a080b" stop-opacity="0"/><stop offset="1" stop-color="#0a080b"/></linearGradient>
      <filter id="${u}b"><feGaussianBlur stdDeviation="2.5"/></filter>
    </defs>
    <rect width="300" height="400" fill="url(#${u}c)"/>
    <circle cx="150" cy="118" r="92" fill="url(#${u}e)" class="eclipse"/>
    <circle cx="150" cy="118" r="52" fill="#07060a"/>
    <path d="M0 290l40-40 26 18 30-48 22 30 30-36 32 40 30-30 34 34 26-20 30 28v174H0z" fill="#140e13"/>
    <path d="M20 290v-60h10v-10h8v10h8v60zM250 290v-80h8l6-14 6 14h8v80z" fill="#0f0a0e"/>
    <g fill="#060507" stroke="${luz}" stroke-opacity=".5" stroke-width="1.6" stroke-linejoin="round">${CORPO[fig]}${extra}${ap && CABECA[fig] ? `<g transform="translate(${CABECA[fig]})">${CABELO[(ap.sexo || 'm') + (ap.rosto || 1)] || ''}</g>` : ''}</g>
    ${olhos}${orbe}
    <rect y="320" width="300" height="80" fill="url(#${u}f)"/>
  </svg>`;
}

// ---------- cenas ilustradas (login e banners) ----------
const TEMAS = {
  sangue: ['#4a0b12', '#ff5a3a'],
  floresta: ['#16261c', '#d9c07a'],
  catedral: ['#24123a', '#c47dff'],
  arena: ['#3a1a08', '#ffae4a'],
  noite: ['#101826', '#9cc4ff'],
};
function cena(tema = 'sangue', detalhe = 'ruinas', chaveArte = null) {
  const img = arte(chaveArte);
  if (img) return `<img src="${img}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`;
  const u = 'c' + (++_uid);
  const [c1, luz] = TEMAS[tema] || TEMAS.sangue;
  const estrelas = Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 397) % 1600}" cy="${(i * 211) % 380}" r="${(i % 3) * .5 + .6}" fill="#fff" opacity="${.15 + (i % 5) * .1}"/>`).join('');
  const extra = {
    ruinas: '<path d="M1040 560v-150h18v-30l14-26 14 26v30h18v80h30v-40h12l10-22 10 22h12v110zM1180 560v-90h20v90z" fill="#0b080b"/><path d="M1090 452h8v14h-8z" fill="' + luz + '" opacity=".7"/>',
    arvores: Array.from({ length: 9 }, (_, i) => { const x = 80 + i * 180, h = 160 + (i % 3) * 60; return `<path d="M${x} 620v-${h}M${x} ${620 - h * .6}l-40 -50M${x} ${620 - h * .75}l36 -44M${x} ${620 - h * .45}l30 -20" stroke="#070507" stroke-width="${8 - i % 3 * 2}" fill="none"/><line x1="${x + 20}" y1="${620 - h * .7}" x2="${x + 22}" y2="${640 - h * .45}" stroke="#070507" stroke-width="1.5"/>`; }).join(''),
    catedral: '<path d="M640 600V330l40-80 40 80v-60l60-120 60 120v60l40-80 40 80v270z" fill="#0b080e"/><path d="M770 330a30 40 0 0 1 60 0v60h-60z" fill="' + luz + '" opacity=".5"/><circle cx="800" cy="250" r="14" fill="' + luz + '" opacity=".6"/>',
    arena: Array.from({ length: 11 }, (_, i) => `<rect x="${200 + i * 110}" y="${380 + Math.abs(5 - i) * 12}" width="40" height="260" fill="#0c0807"/><circle cx="${220 + i * 110}" cy="${370 + Math.abs(5 - i) * 12}" r="8" fill="${luz}" opacity=".85"/>`).join('') + '<path d="M150 400q650 -120 1300 0v40q-650 -110 -1300 0z" fill="#0c0807"/>',
  }[detalhe] || '';
  const corvo = (x, y, s) => `<path d="M${x} ${y}q${6 * s} ${-6 * s} ${12 * s} 0q${6 * s} ${-6 * s} ${12 * s} 0" stroke="#050405" stroke-width="${2.4 * s}" fill="none"/>`;
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="${u}s" x2="0" y2="1"><stop offset="0" stop-color="#060408"/><stop offset=".55" stop-color="${c1}"/><stop offset="1" stop-color="#120a0c"/></linearGradient>
      <radialGradient id="${u}e"><stop offset=".5" stop-color="${luz}" stop-opacity="0"/><stop offset=".58" stop-color="${luz}"/><stop offset=".7" stop-color="${luz}" stop-opacity=".35"/><stop offset="1" stop-color="${luz}" stop-opacity="0"/></radialGradient>
      <radialGradient id="${u}g" cx="50%" cy="100%" r="70%"><stop offset="0" stop-color="${luz}" stop-opacity=".25"/><stop offset="1" stop-color="${luz}" stop-opacity="0"/></radialGradient>
      <filter id="${u}n"><feGaussianBlur stdDeviation="30"/></filter>
    </defs>
    <rect width="1600" height="900" fill="url(#${u}s)"/>
    ${estrelas}
    <rect width="1600" height="900" fill="url(#${u}g)"/>
    <circle cx="1120" cy="250" r="230" fill="url(#${u}e)" class="eclipse"/>
    <circle cx="1120" cy="250" r="118" fill="#050306"/>
    <path d="M0 560l120-90 90 50 140-140 120 110 100-70 150 120 130-150 140 120 120-80 160 130 140-100 90 60v340H0z" fill="#1a1016" opacity=".85"/>
    <path d="M0 640l160-70 120 40 180-90 150 80 170-60 160 90 200-80 160 70 140-40 160 60v260H0z" fill="#110a0e"/>
    ${extra}
    <g class="corvo">${corvo(200, 300, 1.4)}${corvo(250, 330, 1)}${corvo(160, 340, .8)}</g>
    <g class="corvo b">${corvo(100, 220, 1.1)}${corvo(140, 250, .7)}</g>
    <ellipse class="nevoa" cx="500" cy="720" rx="700" ry="70" fill="#d8c8c0" opacity=".08" filter="url(#${u}n)"/>
    <ellipse class="nevoa b" cx="1200" cy="780" rx="800" ry="80" fill="#d8c8c0" opacity=".1" filter="url(#${u}n)"/>
    <path d="M0 760l200-30 260 40 300-50 280 40 300-30 260 40v190H0z" fill="#08060a"/>
  </svg>`;
}

function banner(titulo, texto, tema = 'sangue', detalhe = 'ruinas', extra = '', chaveArte = null) {
  return `<div class="banner">${cena(tema, detalhe, chaveArte)}<div><h1>${titulo}</h1>${texto ? `<p>${texto}</p>` : ''}${extra}</div></div>`;
}

const NOME_ATR = { for: 'FOR', agi: 'AGI', vig: 'VIG', von: 'VON' };

function itemHtml(it, botoes = '') {
  const rar = G.dados.raridades.find((r) => r.id === it.raridade);
  const linhas = [];
  if (it.dano) linhas.push(`Dano <b>${it.dano[0]}–${it.dano[1]}</b>`);
  if (it.armadura) linhas.push(`Armadura <b>${it.armadura}</b>`);
  for (const [k, v] of Object.entries(it.bonus || {})) linhas.push(`<span class="${v < 0 ? 'neg' : ''}">${v > 0 ? '+' : ''}${v} ${NOME_ATR[k]}</span>`);
  const req = it.nivel > G.est.nivel + 2 ? `<span class="neg"> · requer nv ${it.nivel - 2}</span>` : '';
  return `<div class="item r-${it.raridade}">
    <div class="icone">${(() => { const im = arte(`itens/${slug(it.base || '')}`) || arte(`itens/${it.slot}`); return im ? `<img src="${im}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:9px">` : icone(it.slot); })()}</div>
    <div class="nome">${esc(it.nome)}</div>
    <div class="fraco pequeno">${G.dados.slots[it.slot]} · ${rar.nome} · nv ${it.nivel}${req}</div>
    <div class="st">${linhas.join(' · ') || '&nbsp;'}</div>
    ${botoes ? `<div class="acoes">${botoes}</div>` : ''}
  </div>`;
}

function barra(atual, max, classe = '', texto = null) {
  const pct = Math.max(0, Math.min(100, (atual / max) * 100));
  return `<div class="barra ${classe}"><i style="width:${pct}%"></i><span>${texto ?? `${fmt(atual)} / ${fmt(max)}`}</span></div>`;
}

// barra de progresso com tempo que atualiza sozinha (ver tick em main.js)
function barraTempo(inicio, fim) {
  return `<div class="barra tempo" data-ini="${inicio}" data-fim="${fim}"><i style="width:0%"></i><span data-falta="${fim}"></span></div>`;
}

function sair() {
  localStorage.removeItem('jc_token');
  API.token = null;
  G.est = null;
  if (window.AR?.ws) AR.ws.close();
  telaLogin();
}
