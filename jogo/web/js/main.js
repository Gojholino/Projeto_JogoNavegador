// Inicialização, cliques e relógio do jogo.
'use strict';

async function carregarEstado() {
  const e = await API.req('GET', '/api/estado');
  G.offset = e.agora - Date.now() / 1000;
  G.est = e;
}

async function acao(nome, corpo = {}) {
  try {
    const r = await API.req('POST', '/api/acao/' + nome, corpo);
    G.offset = r.estado.agora - Date.now() / 1000;
    G.est = r.estado;
    return r.resultado ?? true;
  } catch (err) {
    aviso(err.message, true);
    return null;
  }
}

// Cada data-a="..." nos botões chama um destes.
const CLIQUES = {
  'login-modo': (b) => telaLogin(b.dataset.v),
  sair: () => sair(),
  'fechar-modal': () => fecharModal(),
  ir: (b) => { G.tela = b.dataset.v; if (b.dataset.v === 'ranking') G.ranking = null; clearInterval(G.animLuta); render(); window.scrollTo(0, 0); },
  evoluir: (b) => {
    const c = G.dados.classes[b.dataset.v];
    modal(`<h2>Tornar-se ${c.nome}?</h2><p>${c.desc}</p><p class="fraco pequeno">A escolha é definitiva. Seu roteiro será trocado pelo sugerido da classe (dá para editar depois).</p>
      <button data-a="evoluir-ok" data-v="${b.dataset.v}">Confirmar</button>`);
  },
  'evoluir-ok': async (b) => { fecharModal(); if (await acao('evoluir', { classe: b.dataset.v })) { aviso('Novo caminho escolhido.'); render(); } },
  aparencia: () => { G.apCriacao = false; G.ap = { ...G.est.aparencia }; modalAparencia(); },
  'ap-op': (b) => {
    G.ap[b.dataset.t] = b.dataset.v;
    if (b.dataset.t === 'sexo') G.ap.barba = b.dataset.v === 'f' ? 'nenhuma' : (G.ap.barba === 'nenhuma' ? 'rala' : G.ap.barba);
    modalAparencia();
  },
  'ap-sorte': () => {
    const A = G.dados.aparencia, sorteia = (o) => { const k = Object.keys(o); return k[Math.floor(Math.random() * k.length)]; };
    const sexo = G.ap.sexo;
    G.ap = { sexo, pele: sorteia(A.peles), olhos: sorteia(A.olhos), cabelo: sorteia(A.cabelos), cor_cabelo: sorteia(A.cores_cabelo),
      barba: sexo === 'f' ? 'nenhuma' : sorteia(A.barbas), cicatriz: sorteia(A.cicatrizes) };
    modalAparencia();
  },
  'ap-ok': async () => {
    const criacao = G.apCriacao;
    const r = await acao('aparencia', { aparencia: G.ap });
    if (!r) return;
    fecharModal(); G.apCriacao = false; render();
    if (criacao) modal(`<h2>Prólogo</h2><div class="historia">${esc(G.dados.prologo)}</div>`);
    else aviso(r.custo ? `Aparência trocada (−${r.custo} Lágrimas).` : 'Aparência salva.');
  },
  treinar: async (b) => { if (await acao('treinar', { atributo: b.dataset.v })) render(); },
  equipar: async (b) => { if (await acao('equipar', { id: b.dataset.v })) render(); },
  desequipar: async (b) => { if (await acao('desequipar', { slot: b.dataset.v })) render(); },
  vender: async (b) => { const r = await acao('vender', { id: b.dataset.v }); if (r) { aviso(`Vendido por ${r} ouro.`); render(); } },
  'missao-iniciar': async (b) => { if (await acao('missao_iniciar', { id: b.dataset.v })) render(); },
  'missao-cancelar': async () => { if (await acao('missao_cancelar')) render(); },
  'missao-concluir': async () => {
    const m = G.est.missao || {};
    const r = await acao('missao_concluir');
    if (r) mostrarLuta(r, 'Contrato', 'missoes', 'monstro', arteVar(`inimigos/${slug(m.inimigo || '')}`, m.id));
  },
  capitulo: async () => {
    const r = await acao('capitulo');
    if (r) mostrarLuta(r, `Capítulo: ${r.capitulo.titulo}`, 'missoes', 'monstro', `chefes/${slug(r.capitulo.chefe)}`);
  },
  'trabalho-iniciar': async (b) => {
    const horas = +$('#h-' + b.dataset.v).value;
    if (await acao('trabalho_iniciar', { id: b.dataset.v, horas })) render();
  },
  'trabalho-concluir': async () => { const r = await acao('trabalho_concluir'); if (r) { aviso(`+${fmt(r.ouro)} ouro.`); render(); } },
  'trabalho-cancelar': async () => { if (await acao('trabalho_cancelar')) render(); },
  'salvar-roteiro': async () => {
    const roteiro = [0, 1, 2, 3, 4, 5].map((i) => $('#r-' + i).value);
    const ok = await acao('roteiro', {
      roteiro, padrao: $('#r-padrao').value,
      regra: { ativa: $('#r-ativa').checked, limite: +$('#r-limite').value, acao: $('#r-acao').value },
    });
    if (ok) { aviso('Roteiro salvo.'); render(); }
  },
  duelo: async (b) => {
    const op = G.est.duelos.oponentes.find((o) => o.id === b.dataset.v);
    const r = await acao('duelo', { id: b.dataset.v });
    if (r) mostrarLuta(r, `Duelo contra ${op.nome}`, 'duelos', op.classe, null, op.aparencia);
  },
  espionar: async (b) => { if (await acao('espionar', { id: b.dataset.v })) render(); },
  'loja-comprar': async (b) => { if (await acao('loja_comprar', { id: b.dataset.v })) { aviso('Comprado. Está na mochila.'); render(); } },
  'consumivel-comprar': async (b) => { if (await acao('consumivel_comprar', { id: b.dataset.v })) render(); },
  'lagrimas-comprar': async (b) => { const r = await acao('lagrimas_comprar', { id: b.dataset.v }); if (r) { aviso(`+${r} Lágrimas de Sangue (simulado).`); render(); } },
  premium: async (b) => {
    const r = await acao('premium', { id: b.dataset.v });
    if (!r) return;
    if (r.item) modal(`<h2>Baú do Sacrifício</h2><p>Algo se mexe dentro do baú…</p>${itemHtml(r.item)}`);
    else aviso('Feito.');
    render();
  },
  'pular-luta': () => G.pularLuta?.(),
  'arena-entrar': () => arenaEntrar(),
  'arena-lobby': () => { AR.fase = 'lobby'; render(); },
  'arena-zona': (b) => { AR.jog[b.dataset.t] = b.dataset.v; render(); },
  'arena-item': (b) => { AR.jog.item = AR.jog.item === b.dataset.v ? null : b.dataset.v; render(); },
  'arena-jogar': () => arenaJogar(),
  'arena-desistir': () => { AR.ws?.send(JSON.stringify({ tipo: 'desistir' })); },
};

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]');
  if (!b || b.disabled) return;
  const fn = CLIQUES[b.dataset.a];
  if (fn) fn(b);
});

// Relógio: atualiza barras e contagens sem redesenhar a tela.
let ultimoSync = Date.now();
function tick() {
  const t = agora();
  document.querySelectorAll('[data-ini]').forEach((el) => {
    const ini = +el.dataset.ini, fim = +el.dataset.fim;
    el.querySelector('i').style.width = Math.min(100, ((t - ini) / (fim - ini)) * 100) + '%';
  });
  document.querySelectorAll('[data-falta]').forEach((el) => {
    const f = +el.dataset.falta - t;
    el.textContent = f > 0 ? 'faltam ' + fmtT(f) : 'pronto!';
  });
  const cr = $('[data-prazo]');
  if (cr) cr.textContent = AR.enviada ? '…' : Math.max(0, Math.ceil((AR.prazoAte - Date.now()) / 1000));
}

setInterval(async () => {
  if (!G.est) return;
  const e = G.est, t = agora();
  tick();
  // um timer acabou? sincroniza e redesenha (só em telas sem formulário aberto)
  const terminou = [e.missao?.fim, e.trabalho?.fim, e.duelos.cooldown_ate, e.derivado.folego_prox]
    .some((f) => f && f <= t && f > t - 1.2);
  if ((terminou || Date.now() - ultimoSync > 30000) && !['roteiro', 'luta', 'arena'].includes(G.tela)) {
    ultimoSync = Date.now();
    try { await carregarEstado(); render(); } catch (err) { /* offline momentâneo */ }
  } else if (terminou) {
    renderMenu();
  }
}, 1000);

(async function iniciar() {
  try {
    G.dados = await API.req('GET', '/api/dados');
  } catch (e) {
    $('#app').innerHTML = '<p style="padding:40px">Não foi possível falar com o servidor.</p>';
    return;
  }
  if (API.token) {
    try { await carregarEstado(); montar(); return; } catch (e) { /* token velho */ }
  }
  telaLogin();
})();
