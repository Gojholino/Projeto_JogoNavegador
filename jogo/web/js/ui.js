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

// Retrato do personagem por classe (silhueta + brilho da Marca)
function retrato(classe, nome = '') {
  const cor = { mercenario: '#8a1c1c', cacador: '#3f5a3a', herege: '#4a2d6b' }[classe] || '#5a2a1a';
  const arma = {
    mercenario: '<path d="M150 40 L162 40 L166 250 L146 250z" fill="#2a2522" stroke="#4a403a"/><rect x="132" y="244" width="48" height="8" fill="#3a2f28"/>',
    cacador: '<path d="M60 120 q-20 60 0 120" stroke="#3a2f28" stroke-width="5" fill="none"/><line x1="60" y1="120" x2="60" y2="240" stroke="#6b5a4a" stroke-width="1"/>',
    herege: '<line x1="155" y1="60" x2="150" y2="300" stroke="#3a2f28" stroke-width="7"/><circle cx="156" cy="58" r="12" fill="none" stroke="#a04ad0" stroke-width="2"/><circle cx="156" cy="58" r="5" fill="#d06aff"/>',
  }[classe] || '';
  return `<svg viewBox="0 0 220 300" role="img" aria-label="Retrato de ${esc(nome)}">
    <defs>
      <radialGradient id="ceu" cx="50%" cy="20%" r="80%"><stop offset="0" stop-color="${cor}"/><stop offset="1" stop-color="#0a0807"/></radialGradient>
      <radialGradient id="marca" r="50%"><stop offset="0" stop-color="#ff4a2a"/><stop offset="1" stop-color="#ff4a2a" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="220" height="300" fill="url(#ceu)"/>
    <circle cx="110" cy="62" r="30" fill="#c22" opacity=".35"/>
    <circle cx="110" cy="62" r="22" fill="#0a0807"/>
    <path d="M0 300 L0 250 Q40 230 70 245 L110 225 L150 245 Q190 230 220 250 L220 300z" fill="#0d0a09"/>
    ${arma}
    <path d="M110 105 c-16 0 -26 12 -26 28 c0 10 4 18 10 22 l-30 18 c-12 8 -18 22 -20 40 l-6 87 h144 l-6 -87 c-2 -18 -8 -32 -20 -40 l-30 -18 c6 -4 10 -12 10 -22 c0 -16 -10 -28 -26 -28z" fill="#0b0908" stroke="#2a201b"/>
    <circle cx="104" cy="133" r="2.2" fill="#ff5030"/>
    <circle cx="104" cy="200" r="22" fill="url(#marca)"/>
    <path d="M98 188 l6 10 l-4 4 l8 12" stroke="#ff5a3a" stroke-width="2" fill="none"/>
  </svg>`;
}

const NOME_ATR = { for: 'FOR', agi: 'AGI', vig: 'VIG', von: 'VON' };

function itemHtml(it, botoes = '') {
  const rar = G.dados.raridades.find((r) => r.id === it.raridade);
  const linhas = [];
  if (it.dano) linhas.push(`Dano ${it.dano[0]}–${it.dano[1]}`);
  if (it.armadura) linhas.push(`Armadura ${it.armadura}`);
  for (const [k, v] of Object.entries(it.bonus || {})) linhas.push(`<span class="${v < 0 ? 'neg' : ''}">${v > 0 ? '+' : ''}${v} ${NOME_ATR[k]}</span>`);
  const req = it.nivel > G.est.nivel + 2 ? `<span class="neg"> · requer nv ${it.nivel - 2}</span>` : '';
  return `<div class="item r-${it.raridade}">
    <div class="nome">${esc(it.nome)}</div>
    <div class="fraco pequeno">${G.dados.slots[it.slot]} · ${rar.nome} · nv ${it.nivel}${req}</div>
    <div class="st">${linhas.join(' · ') || '&nbsp;'}</div>
    ${botoes ? `<div class="linha mt" style="margin-top:8px">${botoes}</div>` : ''}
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
