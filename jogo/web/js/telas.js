// Telas do jogo. Cada tela é uma função que devolve HTML a partir de G.est.
'use strict';

const MENU = [
  ['personagem', 'Personagem'],
  ['missoes', 'Missões'],
  ['trabalho', 'Trabalho'],
  ['roteiro', 'Roteiro de Combate'],
  ['duelos', 'Duelos de Sangue'],
  ['arena', 'Arena ao Vivo'],
  ['ferreiro', 'Ferreiro'],
  ['mercado', 'Mercado Negro'],
  ['cronica', 'Crônica'],
  ['ranking', 'Ranking'],
];

// ------------------------------------------------------------ login / criação

function telaLogin(modo = 'entrar') {
  const d = G.dados;
  const classes = Object.entries(d.classes).map(([id, c], i) => `
    <label><input type="radio" name="classe" value="${id}" ${i === 0 ? 'checked' : ''}>
      <div><b class="ouro">${c.nome}</b><div class="pequeno">${c.desc}</div>
      <div class="fraco pequeno">FOR ${c.base.for} · AGI ${c.base.agi} · VIG ${c.base.vig} · VON ${c.base.von}</div></div>
    </label>`).join('');
  $('#app').innerHTML = `
  <div class="tela-login"><div class="painel">
    <h1 style="color:var(--sangue-vivo);text-align:center;font-size:44px">${d.nome}</h1>
    <p class="fraco" style="text-align:center">Um jogo de navegador sobre dívidas de sangue, contratos sujos e uma noite que nunca terminou.</p>
    <div class="linha" style="justify-content:center;margin:14px 0">
      <button class="${modo === 'entrar' ? '' : 'sec'}" data-a="login-modo" data-v="entrar">Entrar</button>
      <button class="${modo === 'criar' ? '' : 'sec'}" data-a="login-modo" data-v="criar">Criar personagem</button>
    </div>
    <form id="f-login" class="form">
      <input name="usuario" placeholder="Usuário" autocomplete="username" required>
      <input name="senha" type="password" placeholder="Senha (mín. 6)" autocomplete="${modo === 'entrar' ? 'current-password' : 'new-password'}" required>
      ${modo === 'criar' ? `<input name="nome" placeholder="Nome do personagem" required maxlength="20">
        <div class="classes">${classes}</div>` : ''}
      <button type="submit">${modo === 'entrar' ? 'Entrar' : 'Jurar vingança'}</button>
    </form>
  </div></div>`;
  $('#f-login').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    try {
      const r = await API.req('POST', modo === 'entrar' ? '/api/entrar' : '/api/registrar', f);
      API.token = r.token;
      localStorage.setItem('jc_token', r.token);
      await carregarEstado();
      G.tela = 'personagem';
      montar();
      if (modo === 'criar') modal(`<h2>Prólogo</h2><div class="historia">${esc(d.prologo)}</div>`);
    } catch (err) { aviso(err.message, true); }
  });
}

// ------------------------------------------------------------ estrutura

function montar() {
  $('#app').innerHTML = `
    <header id="topo"></header>
    <div id="corpo"><nav id="menu"></nav><main id="principal"></main></div>`;
  render();
}

function renderTopo() {
  const e = G.est, d = e.derivado;
  $('#topo').innerHTML = `
    <div class="logo">${G.dados.nome}</div>
    <div class="recurso" title="Nível e experiência"><b>${esc(e.nome)}</b>&nbsp;nv ${e.nivel}
      <div style="width:90px">${barra(e.xp, d.xp_proximo, 'xp', `${Math.floor(e.xp / d.xp_proximo * 100)}%`)}</div></div>
    <div class="recurso" title="Fôlego: gasto em missões, recupera com o tempo">${IC.folego}<b>${e.folego}</b>/${e.folego_max}</div>
    <div class="recurso" title="Ouro">${IC.ouro}<b>${fmt(e.ouro)}</b></div>
    <div class="recurso" title="Lágrimas de Sangue (moeda premium)">${IC.lagrima}<b>${fmt(e.lagrimas)}</b></div>
    <div class="recurso" title="Honra (ranking PvP)">${IC.honra}<b>${fmt(e.honra)}</b></div>
    <button class="sec peq" data-a="sair">Sair</button>`;
}

function renderMenu() {
  const e = G.est;
  const badge = {
    missoes: e.missao && agora() >= e.missao.fim ? '!' : '',
    trabalho: e.trabalho && agora() >= e.trabalho.fim ? '!' : '',
    duelos: agora() >= e.duelos.cooldown_ate ? '' : '',
  };
  $('#menu').innerHTML = MENU.map(([id, nome]) =>
    `<button class="${G.tela === id ? 'ativo' : ''}" data-a="ir" data-v="${id}">${nome}${badge[id] ? `<span class="badge">${badge[id]}</span>` : ''}</button>`).join('');
}

function render() {
  if (!G.est) return;
  renderTopo();
  renderMenu();
  const fn = TELAS[G.tela] || TELAS.personagem;
  $('#principal').innerHTML = fn();
  if (G.tela === 'luta') iniciarAnimacaoLuta();
  tick();
}

const TELAS = {};

// ------------------------------------------------------------ personagem

TELAS.personagem = () => {
  const e = G.est, d = e.derivado, st = d.stats, D = G.dados;
  const atr = Object.entries(D.atributos).map(([k, a]) => `
    <tr><td><b>${a.nome}</b><div class="fraco pequeno">${a.desc}</div></td>
      <td class="num">${e.attr[k]}${st[k] !== e.attr[k] ? ` <span class="fraco">(${st[k]})</span>` : ''}</td>
      <td class="num"><button class="peq ouro-btn" data-a="treinar" data-v="${k}" ${e.ouro < d.custos_treino[k] ? 'disabled' : ''}>+1 · ${fmt(d.custos_treino[k])}</button></td></tr>`).join('');
  const slots = Object.entries(D.slots).map(([s, nome]) => e.equip[s]
    ? itemHtml(e.equip[s], `<button class="peq sec" data-a="desequipar" data-v="${s}">Remover</button>`)
    : `<div class="slot-vazio">${nome}: vazio</div>`).join('');
  const mochila = e.mochila.length ? e.mochila.map((it) => itemHtml(it,
    `<button class="peq" data-a="equipar" data-v="${it.id}">Equipar</button><button class="peq sec" data-a="vender" data-v="${it.id}">Vender ${fmt(it.valor)}</button>`)).join('')
    : '<p class="fraco">A mochila está vazia. Missões e chefes deixam cair equipamentos.</p>';
  const cons = Object.entries(D.consumiveis).map(([k, c]) => `<div><b>${e.consumiveis[k] || 0}×</b> ${c.nome} <span class="fraco pequeno">— ${c.desc}</span></div>`).join('');
  return `
  <div class="grade g-pers">
    <div class="painel">
      <div class="retrato">${retrato(e.classe, e.nome)}</div>
      <h2 class="mt">${esc(e.nome)}</h2>
      <p class="fraco">${D.classes[e.classe].nome} · nível ${e.nivel}${d.pacto ? ' · <span class="sangue">Pacto Sombrio</span>' : ''}</p>
      <table>
        <tr><td>Vida</td><td class="num">${fmt(st.max_hp)}</td></tr>
        <tr><td>Dano</td><td class="num">${st.dano[0]}–${st.dano[1]}</td></tr>
        <tr><td>Armadura</td><td class="num">${st.armadura}</td></tr>
        <tr><td>Missões</td><td class="num">${e.stats.missoes}</td></tr>
        <tr><td>Duelos (V/D)</td><td class="num">${e.stats.duelos_v}/${e.stats.duelos_d}</td></tr>
        <tr><td>Arena (V/D)</td><td class="num">${e.stats.arena_v}/${e.stats.arena_d}</td></tr>
        <tr><td>Emboscadas (V/D)</td><td class="num">${e.stats.defesas_v}/${e.stats.defesas_d}</td></tr>
      </table>
    </div>
    <div class="grade">
      <div class="painel"><h3>Treinamento</h3>
        <p class="fraco pequeno">Ouro vira força. Cada ponto custa mais que o anterior.</p>
        <table>${atr}</table></div>
      <div class="painel"><h3>Equipado</h3><div class="slots">${slots}</div></div>
      <div class="painel"><div class="linha entre"><h3>Mochila</h3><span class="fraco">${e.mochila.length}/${e.mochila_max}</span></div>
        <div class="slots">${mochila}</div></div>
      <div class="painel"><h3>Consumíveis (Arena)</h3>${cons}</div>
    </div>
  </div>`;
};

// ------------------------------------------------------------ missões

TELAS.missoes = () => {
  const e = G.est, d = e.derivado;
  let cap = '';
  if (d.capitulo) {
    const c = d.capitulo, ok = e.nivel >= c.nivel;
    cap = `<div class="painel capitulo">
      <div class="linha entre"><h2>Capítulo ${e.capitulo + 1}: ${c.titulo}</h2><span class="fraco">nível ${c.nivel}+</span></div>
      <div class="historia">${esc(c.intro)}</div>
      <div class="linha mt"><button data-a="capitulo" ${!ok || e.missao || e.trabalho ? 'disabled' : ''}>Enfrentar ${esc(c.chefe)}</button>
      <span class="fraco pequeno">Custa 20 de fôlego · chefe dropa item Raro ou melhor${!ok ? ` · <span class="sangue">requer nível ${c.nivel}</span>` : ''}</span></div>
    </div>`;
  } else {
    cap = '<div class="painel capitulo"><h2>Ato I concluído</h2><p>A voz do Bispo ainda ecoa. Novos capítulos virão.</p></div>';
  }
  let corpo;
  if (e.missao) {
    const m = e.missao, pronto = agora() >= m.fim;
    corpo = `<div class="painel"><h3>Em missão: ${esc(m.inimigo)}</h3>
      <p>${esc(m.texto)}</p>
      ${barraTempo(m.inicio, m.fim)}
      <div class="linha mt">
        ${pronto ? '<button data-a="missao-concluir">Enfrentar o inimigo</button>'
        : `<button class="ouro-btn" data-a="premium" data-v="acelerar">Concluir agora · ${d.custo_acelerar} ${IC.lagrima}</button>
           <button class="sec" data-a="missao-cancelar">Abandonar</button>`}
      </div></div>`;
  } else if (e.trabalho) {
    corpo = '<div class="painel"><p>Você está trabalhando. Termine o turno para aceitar contratos.</p><button data-a="ir" data-v="trabalho">Ver trabalho</button></div>';
  } else {
    corpo = `<div class="grade g3">${e.ofertas.map((o) => `
      <div class="painel">
        <h3>${esc(o.inimigo)} <span class="fraco pequeno">nv ${o.nivel_inimigo}</span></h3>
        <p class="pequeno">${esc(o.texto)}</p>
        <table class="pequeno">
          <tr><td>Duração</td><td class="num">${fmtMin(o.duracao)}</td></tr>
          <tr><td>Fôlego</td><td class="num">${o.folego}</td></tr>
          <tr><td>Ouro</td><td class="num">${fmt(o.ouro)}</td></tr>
          <tr><td>XP</td><td class="num">${fmt(o.xp)}</td></tr>
          <tr><td>Chance de item</td><td class="num">${Math.round(o.chance_item * 100)}%</td></tr>
        </table>
        <button class="mt" data-a="missao-iniciar" data-v="${o.id}" ${e.folego < o.folego ? 'disabled' : ''}>Aceitar contrato</button>
      </div>`).join('')}</div>
      <div class="linha mt"><span class="fraco pequeno">Região: ${esc(e.ofertas[0]?.regiao || '')}. Não gostou dos contratos?</span>
        <button class="peq ouro-btn" data-a="premium" data-v="ofertas">Novos contratos · ${G.dados.premium.ofertas.custo} ${IC.lagrima}</button>
        ${e.folego < 20 ? `<button class="peq ouro-btn" data-a="premium" data-v="folego">Recarregar fôlego · ${G.dados.premium.folego.custo} ${IC.lagrima}</button>` : ''}</div>`;
  }
  return `<h1>Missões</h1>${cap}<div class="mt">${corpo}</div>`;
};

// ------------------------------------------------------------ trabalho

TELAS.trabalho = () => {
  const e = G.est, D = G.dados;
  if (e.trabalho) {
    const t = e.trabalho, pronto = agora() >= t.fim;
    return `<h1>Trabalho</h1><div class="painel">
      <h3>${D.trabalhos[t.id].nome} · ${t.horas}h</h3><p>${D.trabalhos[t.id].desc}</p>
      ${barraTempo(t.inicio, t.fim)}
      <p class="mt">Pagamento: ${IC.ouro} <b>${fmt(t.ouro)}</b></p>
      <div class="linha">${pronto ? '<button data-a="trabalho-concluir">Receber pagamento</button>'
        : `<button class="ouro-btn" data-a="premium" data-v="acelerar">Terminar agora · ${e.derivado.custo_acelerar} ${IC.lagrima}</button>
           <button class="sec" data-a="trabalho-cancelar">Largar o trabalho (sem pagamento)</button>`}</div></div>`;
  }
  const cards = Object.entries(D.trabalhos).map(([id, t]) => {
    const ok = e.nivel >= t.nivel;
    return `<div class="painel"><h3>${t.nome}</h3><p class="pequeno">${t.desc}</p>
      <p>${IC.ouro} <b>${fmt(e.derivado.ouro_hora[id])}</b> por hora</p>
      <div class="linha"><select id="h-${id}">${[1, 2, 3, 4, 5, 6, 7, 8].map((h) => `<option value="${h}">${h}h</option>`).join('')}</select>
      <button data-a="trabalho-iniciar" data-v="${id}" ${!ok || e.missao ? 'disabled' : ''}>${ok ? 'Trabalhar' : `Nível ${t.nivel}`}</button></div></div>`;
  }).join('');
  return `<h1>Trabalho</h1>
    <p class="fraco">Deixe o personagem trabalhando enquanto você vive a sua vida. Nada de missões enquanto isso.
    ${G.dados.escala !== 1 ? `<br>Modo teste: 1 hora de jogo = ${fmtT(3600 / G.dados.escala)}.` : ''}</p>
    <div class="grade g3">${cards}</div>`;
};

// ------------------------------------------------------------ roteiro

TELAS.roteiro = () => {
  const e = G.est, A = G.dados.acoes;
  const opcoes = (sel) => Object.entries(A).map(([k, a]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${a.nome}</option>`).join('');
  return `<h1>Roteiro de Combate</h1>
  <p>Toda luta automática — missões, chefes, duelos e as <b>emboscadas que você sofre offline</b> — segue este roteiro.
  Ler o roteiro do adversário e montar o seu é o jogo dentro do jogo.</p>
  <div class="painel">
    <div class="roteiro">${e.roteiro.map((a, i) => `<label>Round ${i + 1}<select id="r-${i}">${opcoes(a)}</select></label>`).join('')}</div>
    <div class="linha mt">
      <label>Depois do round 6: <select id="r-padrao">${opcoes(e.padrao)}</select></label>
    </div>
    <div class="linha mt">
      <label><input type="checkbox" id="r-ativa" ${e.regra.ativa ? 'checked' : ''}> Regra de emergência:</label>
      <span>se minha vida cair abaixo de</span>
      <select id="r-limite">${[10, 20, 30, 40, 50, 60, 70].map((v) => `<option ${v === e.regra.limite ? 'selected' : ''}>${v}</option>`).join('')}</select><span>%, usar</span>
      <select id="r-acao">${opcoes(e.regra.acao)}</select><span class="fraco pequeno">(uma vez por luta)</span>
    </div>
    <button class="mt" data-a="salvar-roteiro">Salvar roteiro</button>
  </div>
  <h2 class="mt">Ações</h2>
  <div class="acoes-ajuda">${Object.values(A).map((a) => `<div class="painel"><b class="ouro">${a.nome}</b><div>${a.desc}</div></div>`).join('')}</div>
  <div class="painel mt pequeno"><b class="ouro">Quem ganha de quem:</b> Golpe Pesado quebra Defesa · Esquiva anula Golpe Pesado e contra-ataca ·
  Defesa anula Ataque e Fúria · Fogo Negro atravessa Esquiva · Fúria é arriscada (você recebe +25%). Se ninguém cair em 12 rounds, vence quem tiver mais % de vida.</div>`;
};

// ------------------------------------------------------------ duelos offline

TELAS.duelos = () => {
  const e = G.est, A = G.dados.acoes, cd = e.duelos.cooldown_ate - agora();
  const linhas = e.duelos.oponentes.map((o) => `
    <div class="painel">
      <div class="linha entre"><h3>${esc(o.nome)}</h3><span class="fraco">nv ${o.nivel}</span></div>
      <div class="fraco pequeno">${G.dados.classes[o.classe].nome} · ${IC.honra} ${fmt(o.honra)} honra</div>
      <table class="pequeno mt">
        <tr><td>Vida</td><td class="num">${fmt(o.stats.max_hp)}</td></tr>
        <tr><td>Dano</td><td class="num">${o.stats.dano[0]}–${o.stats.dano[1]}</td></tr>
        <tr><td>Armadura</td><td class="num">${o.stats.armadura}</td></tr>
        <tr><td>AGI / VON</td><td class="num">${o.stats.agi} / ${o.stats.von}</td></tr>
      </table>
      <div class="mt pequeno">${o.roteiro
        ? `<b class="ouro">Roteiro:</b> ${o.roteiro.map((a, i) => `${i + 1}. ${A[a].nome}`).join(' · ')}`
        : `<button class="peq ouro-btn" data-a="espionar" data-v="${o.id}">Espionar roteiro · 1 ${IC.lagrima}</button>`}</div>
      <button class="mt" data-a="duelo" data-v="${o.id}" ${cd > 0 ? 'disabled' : ''}>Desafiar</button>
    </div>`).join('');
  return `<h1>Duelos de Sangue</h1>
    <p>PvP assíncrono: você enfrenta o personagem salvo de outro jogador, roteiro contra roteiro. Vencer rouba ouro e dá honra.
    Enquanto você está offline, outros podem te emboscar — por isso o seu roteiro importa.</p>
    <div class="linha">${cd > 0 ? `<span>Recuperando: <b data-falta="${e.duelos.cooldown_ate}"></b></span>
      <button class="peq ouro-btn" data-a="premium" data-v="duelo">Sede de Sangue · ${G.dados.premium.duelo.custo} ${IC.lagrima}</button>` : '<span class="verde">Pronto para duelar.</span>'}
      <button class="peq sec" data-a="ir" data-v="roteiro">Editar meu roteiro</button></div>
    <div class="grade auto mt">${linhas}</div>`;
};

// ------------------------------------------------------------ ferreiro

TELAS.ferreiro = () => {
  const e = G.est, D = G.dados;
  const itens = e.loja.itens.map((it) => itemHtml(it,
    `<button class="peq ouro-btn" data-a="loja-comprar" data-v="${it.id}" ${e.ouro < it.preco ? 'disabled' : ''}>Comprar · ${fmt(it.preco)}</button>`)).join('') || '<p class="fraco">Sem peças agora.</p>';
  const cons = Object.entries(D.consumiveis).map(([k, c]) => `
    <div class="painel"><b>${c.nome}</b> <span class="fraco">(você tem ${e.consumiveis[k] || 0})</span><div class="pequeno">${c.desc}</div>
    <button class="peq ouro-btn mt" data-a="consumivel-comprar" data-v="${k}" ${e.ouro < e.derivado.precos_consumiveis[k] ? 'disabled' : ''}>Comprar · ${fmt(e.derivado.precos_consumiveis[k])}</button></div>`).join('');
  return `<h1>Ferreiro</h1>
    <p class="fraco">Peças novas a cada ${fmtMin(120)}. Venda o que não usa na tela do Personagem.</p>
    <div class="linha"><button class="peq ouro-btn" data-a="premium" data-v="loja">Subornar o ferreiro (novas peças) · ${D.premium.loja.custo} ${IC.lagrima}</button></div>
    <div class="slots mt">${itens}</div>
    <h2 class="mt">Consumíveis</h2><div class="grade auto">${cons}</div>`;
};

// ------------------------------------------------------------ mercado negro (premium)

TELAS.mercado = () => {
  const e = G.est, D = G.dados;
  const pacotes = D.pacotes.map((p) => `
    <div class="painel" style="text-align:center">
      <div style="font-size:30px">${IC.lagrima.replace('class="ic"', 'class="ic" style="width:42px;height:42px"')}</div>
      <h2>${p.qtd} Lágrimas</h2>${p.tag ? `<div class="ouro">${p.tag}</div>` : ''}
      <button class="ouro-btn mt" data-a="lagrimas-comprar" data-v="${p.id}">${p.preco}</button>
    </div>`).join('');
  const servicos = Object.entries(D.premium).map(([k, s]) => `
    <div class="painel"><b class="ouro">${s.nome}</b><div class="pequeno">${s.desc}</div>
      <button class="peq ouro-btn mt" data-a="premium" data-v="${k}" ${e.lagrimas < s.custo ? 'disabled' : ''}>${s.custo} ${IC.lagrima}</button></div>`).join('');
  return `<h1>Mercado Negro</h1>
    <p>Lágrimas de Sangue: a moeda que compra tempo. ${e.derivado.pacto ? `<span class="sangue">Pacto Sombrio ativo até ${new Date(e.premium.pacto_ate * 1000).toLocaleDateString('pt-BR')}.</span>` : ''}</p>
    <div class="painel pequeno" style="border-color:#7a5a20">Protótipo: os botões de pacote <b>não cobram nada</b> — creditam as Lágrimas direto para teste.
      Na versão real entram Pix e cartão por um provedor de pagamento, e o crédito só acontece após a confirmação dele.</div>
    <div class="grade auto mt">${pacotes}</div>
    <h2 class="mt">Serviços</h2><div class="grade auto">${servicos}</div>`;
};

// ------------------------------------------------------------ crônica

TELAS.cronica = () => {
  const e = G.est, D = G.dados;
  const caps = D.capitulos.slice(0, e.capitulo).map((c, i) => `<div class="painel"><h3>Capítulo ${i + 1}: ${c.titulo}</h3><div class="historia">${esc(c.fim)}</div></div>`).join('');
  const rel = e.relatorios.map((r) => `<tr><td class="fraco pequeno" style="white-space:nowrap">${new Date(r.ts * 1000).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</td>
    <td class="${r.vitoria === true ? '' : r.vitoria === false ? 'sangue' : 'fraco'}">${esc(r.texto)}</td></tr>`).join('');
  return `<h1>Crônica</h1>
    <div class="painel"><h3>Prólogo</h3><div class="historia">${esc(D.prologo)}</div></div>
    <div class="grade mt">${caps}</div>
    <h2 class="mt">Relatórios</h2><div class="painel"><table>${rel || '<tr><td>Nada ainda.</td></tr>'}</table></div>`;
};

// ------------------------------------------------------------ ranking

TELAS.ranking = () => {
  if (!G.ranking) { carregarRanking(); return '<h1>Ranking</h1><p>Carregando…</p>'; }
  const linhas = G.ranking.linhas.map((l, i) => `<tr class="${!l.npc && l.nome === G.est.nome ? 'eu' : ''}">
    <td class="num">${i + 1}</td><td>${esc(l.nome)}${l.npc ? ' <span class="fraco pequeno">(npc)</span>' : ''}</td>
    <td>${G.dados.classes[l.classe]?.nome || ''}</td><td class="num">${l.nivel}</td><td class="num">${fmt(l.honra)}</td></tr>`).join('');
  return `<h1>Ranking de Honra</h1><p class="fraco">Na arena agora: ${G.ranking.arena_online}</p>
    <div class="painel"><table><tr><th class="num">#</th><th>Nome</th><th>Classe</th><th class="num">Nível</th><th class="num">Honra</th></tr>${linhas}</table></div>`;
};

async function carregarRanking() {
  try { G.ranking = await API.req('GET', '/api/ranking'); if (G.tela === 'ranking') render(); } catch (e) { aviso(e.message, true); }
}

// ------------------------------------------------------------ luta automática (replay animado)

TELAS.luta = () => {
  const L = G.luta, l = L.res.luta;
  return `<h1>${esc(L.titulo)}</h1>
  <div class="painel">
    <div class="arena-topo">
      <div class="lutador" id="lut-a"><h3>${esc(l.a.nome)}</h3>${barra(l.a.max_hp, l.a.max_hp)}</div>
      <div class="vs">VS</div>
      <div class="lutador" id="lut-b" style="text-align:right"><h3>${esc(l.b.nome)} <span class="fraco pequeno">nv ${l.b.nivel}</span></h3>${barra(l.b.max_hp, l.b.max_hp)}</div>
    </div>
    <div class="log mt" id="log-luta"></div>
    <div class="linha mt"><button class="sec peq" id="pular" data-a="pular-luta">Pular animação</button></div>
    <div id="fim-luta"></div>
  </div>`;
};

function descreverGolpe(nome, acao, g, cura, alvo) {
  const A = G.dados.acoes;
  let s = `<b>${esc(nome)}</b>: ${A[acao].nome}`;
  if (g.dano) s += ` → <span class="sangue">${g.dano}</span>${g.crit ? ' <b class="ouro">CRÍTICO</b>' : ''}${g.nota ? ` <span class="fraco">(${g.nota})</span>` : ''}`;
  else if (g.esquivou) s += ` → <span class="fraco">${esc(alvo)} evitou</span>`;
  if (cura) s += ` <span class="verde">+${cura} vida</span>`;
  return s;
}

function iniciarAnimacaoLuta() {
  const L = G.luta, l = L.res.luta;
  let i = 0;
  clearInterval(G.animLuta);
  const passo = () => {
    if (i >= l.rounds.length) { clearInterval(G.animLuta); fimLuta(); return; }
    const r = l.rounds[i++];
    const div = document.createElement('div');
    div.innerHTML = `<span class="r">R${r.r}</span>${descreverGolpe(l.a.nome, r.acao_a, r.golpe_a, r.cura_a, l.b.nome)}<br>
      <span class="r" style="visibility:hidden">R${r.r}</span>${descreverGolpe(l.b.nome, r.acao_b, r.golpe_b, r.cura_b, l.a.nome)}`;
    const log = $('#log-luta');
    if (!log) { clearInterval(G.animLuta); return; }
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    $('#lut-a .barra').outerHTML = barra(r.hp_a, l.a.max_hp);
    $('#lut-b .barra').outerHTML = barra(r.hp_b, l.b.max_hp);
    if (r.golpe_b.dano) { $('#lut-a').classList.remove('treme'); void $('#lut-a').offsetWidth; $('#lut-a').classList.add('treme'); }
    if (r.golpe_a.dano) { $('#lut-b').classList.remove('treme'); void $('#lut-b').offsetWidth; $('#lut-b').classList.add('treme'); }
  };
  G.pularLuta = () => { while (i < l.rounds.length) passo(); passo(); };
  G.animLuta = setInterval(passo, 750);
  passo();
}

function fimLuta() {
  const L = G.luta, res = L.res;
  $('#pular')?.remove();
  const premios = [];
  if (res.ouro) premios.push(`${IC.ouro} +${fmt(res.ouro)} ouro`);
  if (res.xp) premios.push(`+${fmt(res.xp)} XP`);
  if (res.honra) premios.push(`${IC.honra} ${res.honra > 0 ? '+' : ''}${res.honra} honra`);
  if (res.subiu) premios.push(`<b class="ouro">Subiu para o nível ${G.est.nivel}!</b>`);
  $('#fim-luta').innerHTML = `
    <div class="resultado ${res.venceu ? 'vit' : 'der'}">
      <h2>${res.venceu ? 'Vitória' : 'Derrota'}</h2>
      <p>${premios.join(' · ') || (res.venceu ? '' : 'Você escapa por pouco, sangrando.')}</p>
      ${res.item ? `<div style="max-width:360px;margin:10px auto;text-align:left">${itemHtml(res.item)}</div>
        ${res.item_guardado === false ? '<p class="fraco pequeno">Mochila cheia: o item foi vendido automaticamente.</p>' : ''}` : ''}
      ${res.capitulo && res.venceu ? `<div class="historia" style="text-align:left;margin:12px 0">${esc(res.capitulo.fim)}</div>` : ''}
      <button data-a="ir" data-v="${L.voltar}">Continuar</button>
    </div>`;
}

function mostrarLuta(res, titulo, voltar) {
  G.luta = { res, titulo, voltar };
  G.tela = 'luta';
  render();
}
