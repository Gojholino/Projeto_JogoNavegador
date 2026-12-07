// Telas do jogo. Cada tela é uma função que devolve HTML a partir de G.est.
'use strict';

const MENU = [
  ['personagem', 'Personagem'],
  ['missoes', 'Missões'],
  ['trabalho', 'Trabalho'],
  ['roteiro', 'Roteiro de Combate'],
  '-',
  ['duelos', 'Duelos de Sangue'],
  ['arena', 'Arena ao Vivo'],
  ['ranking', 'Ranking'],
  '-',
  ['ferreiro', 'Ferreiro'],
  ['mercado', 'Mercado Negro'],
  ['cronica', 'Crônica'],
];

const DETALHE_REGIAO = { valmora: 'ruinas', estrada: 'arvores', marcha: 'arena', 'corvo-alto': 'ruinas', aurelia: 'catedral', 'terras-veladas': 'arvores' };
const regiaoInfo = (id) => (G.dados.regioes.find((r) => r.id === id) || G.dados.regioes[0]);

// ------------------------------------------------------------ login / criação

function telaLogin(modo = 'entrar') {
  const d = G.dados;
  const N = d.niveis;
  const bases = Object.entries(d.classes).filter(([, c]) => c.pai === 'recruta');
  const classes = bases.map(([id, c]) => `
    <label><div class="mini">${retrato(id, c.nome)}</div>
      <div class="txt"><b class="ouro">${c.nome}</b><div class="fraco">${Object.entries(d.classes).filter(([, x]) => x.pai === id).map(([, x]) => x.nome).join(' ou ')}</div></div>
    </label>`).join('');
  $('#app').innerHTML = `
  <div class="tela-login">
    <div class="cena">${cena('sangue', 'ruinas', 'cenas/login')}</div>
    <div class="marca">
      <h1>Juramento<br>de Cinzas</h1>
      <p>Valmora queimou e você sobreviveu. Entre para a Companhia do Corvo Cinzento, venda sua espada numa guerra de barões e suba de recruta a lenda. Mas cuidado: dizem que o céu um dia vai se fechar.</p>
      <div class="tags"><span>RPG de navegador</span><span>Missões em tempo real</span><span>PvP ao vivo e assíncrono</span><span>Dark fantasy</span></div>
    </div>
    <div class="painel">
      <div class="abas">
        <button class="${modo === 'entrar' ? 'ativo' : ''}" data-a="login-modo" data-v="entrar">Entrar</button>
        <button class="${modo === 'criar' ? 'ativo' : ''}" data-a="login-modo" data-v="criar">Criar personagem</button>
      </div>
      <form id="f-login" class="form">
        <input name="usuario" placeholder="Usuário" autocomplete="username" required>
        <input name="senha" type="password" placeholder="Senha (mín. 6)" autocomplete="${modo === 'entrar' ? 'current-password' : 'new-password'}" required>
        ${modo === 'criar' ? `<input name="nome" placeholder="Nome do personagem" required maxlength="20">
          <div class="rotulo">Todos começam como Recruta. No nível ${N.classe} você escolhe uma classe, no ${N.especializacao} uma especialização:</div>
          <div class="classes classes4">${classes}</div>` : ''}
        <button type="submit">${modo === 'entrar' ? 'Entrar no jogo' : 'Jurar vingança'}</button>
      </form>
    </div>
  </div>`;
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
      if (modo === 'criar') { G.apCriacao = true; G.galeria = G.est.aparencia.retrato; modalRetratos(); }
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
    <div class="logo">${LOGO}<span>${G.dados.nome}</span></div>
    <div class="recurso perfil" title="Nível e experiência"><span class="avatar">${retrato(e.classe, e.nome, null, e.aparencia)}</span><b>${esc(e.nome)}</b> nv ${e.nivel}
      <div style="width:70px">${barra(e.xp, d.xp_proximo, 'xp', '')}</div></div>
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
    arena: AR.fase === 'luta' ? '●' : '',
  };
  $('#menu').innerHTML = MENU.map((m) => m === '-' ? '<div class="sep"></div>'
    : `<button class="${G.tela === m[0] ? 'ativo' : ''}" data-a="ir" data-v="${m[0]}">${icone(m[0])}${m[1]}${badge[m[0]] ? `<span class="badge">${badge[m[0]]}</span>` : ''}</button>`).join('');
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
    <div class="atributo">
      <div class="topo"><b>${a.nome}</b><span class="valor">${st[k]}</span></div>
      <div class="fraco pequeno">${a.desc}${st[k] !== e.attr[k] ? ` · base ${e.attr[k]}` : ''}</div>
      <button class="peq ouro-btn" data-a="treinar" data-v="${k}" ${e.ouro < d.custos_treino[k] ? 'disabled' : ''}>Treinar +1 · ${IC.ouro} ${fmt(d.custos_treino[k])}</button>
    </div>`).join('');
  const slots = Object.entries(D.slots).map(([s, nome]) => e.equip[s]
    ? itemHtml(e.equip[s], `<button class="peq sec" data-a="desequipar" data-v="${s}">Remover</button>`)
    : `<div class="slot-vazio">${icone(s)}${nome}: vazio</div>`).join('');
  const mochila = e.mochila.length ? e.mochila.map((it) => itemHtml(it,
    `<button class="peq" data-a="equipar" data-v="${it.id}">Equipar</button><button class="peq sec" data-a="vender" data-v="${it.id}">Vender · ${fmt(it.valor)}</button>`)).join('')
    : '<p class="fraco">A mochila está vazia. Missões e chefes deixam cair equipamentos.</p>';
  const cons = Object.entries(D.consumiveis).map(([k, c]) => `<div class="chip"><span class="rotulo">${c.nome}</span><b>${e.consumiveis[k] || 0}</b></div>`).join('');
  const xpPct = Math.floor(e.xp / d.xp_proximo * 100);
  return `
  <div class="grade g-pers">
    <div class="grade">
      <div class="painel">
        <div class="retrato">${retrato(e.classe, e.nome, null, e.aparencia)}</div>
        <button class="sec peq mt" data-a="retratos">Trocar retrato</button>
        <h2 class="mt" style="color:#fff;margin-bottom:2px">${esc(e.nome)}</h2>
        <p class="fraco">${D.classes[e.classe].nome} · nível ${e.nivel}${d.pacto ? ' · <span class="sangue">Pacto Sombrio</span>' : ''}</p>
        ${barra(e.xp, d.xp_proximo, 'xp', `${fmt(e.xp)} / ${fmt(d.xp_proximo)} XP · ${xpPct}%`)}
      </div>
      <div class="painel">
        <h3>Histórico</h3>
        <table>
          <tr><td>Missões</td><td class="num">${e.stats.missoes}</td></tr>
          <tr><td>Duelos (V/D)</td><td class="num">${e.stats.duelos_v} / ${e.stats.duelos_d}</td></tr>
          <tr><td>Arena (V/D)</td><td class="num">${e.stats.arena_v} / ${e.stats.arena_d}</td></tr>
          <tr><td>Emboscadas (V/D)</td><td class="num">${e.stats.defesas_v} / ${e.stats.defesas_d}</td></tr>
        </table>
      </div>
    </div>
    <div class="grade">
      <div class="chips">
        <div class="chip"><span class="rotulo">Vida</span><b>${fmt(st.max_hp)}</b></div>
        <div class="chip"><span class="rotulo">Dano</span><b>${st.dano[0]}–${st.dano[1]}</b></div>
        <div class="chip"><span class="rotulo">Armadura</span><b>${st.armadura}</b></div>
        <div class="chip"><span class="rotulo">Honra</span><b>${fmt(e.honra)}</b></div>
      </div>
      ${painelCaminho()}
      <div class="painel"><div class="linha entre"><h3>Treinamento</h3><span class="fraco pequeno">Cada ponto custa mais que o anterior</span></div>
        <div class="atributos">${atr}</div></div>
      <div class="painel"><h3>Equipado</h3><div class="slots">${slots}</div></div>
      <div class="painel"><div class="linha entre"><h3>Mochila</h3><span class="fraco pequeno">${e.mochila.length} / ${e.mochila_max}</span></div>
        <div class="slots">${mochila}</div></div>
      <div class="painel"><h3>Consumíveis da Arena</h3><div class="chips">${cons}</div></div>
    </div>
  </div>`;
};

function painelCaminho() {
  const e = G.est, C = G.dados.classes, N = G.dados.niveis, cam = e.derivado.caminho;
  const etapas = cam.map((c, i) => `${i ? '<span class="fraco">›</span>' : ''}<b class="${i === cam.length - 1 ? 'ouro' : ''}">${C[c].nome}</b>`).join(' ');
  const opcoes = e.derivado.evolucoes.map((id) => {
    const c = C[id], ok = e.nivel >= c.nivel;
    const bonus = Object.entries(c.bonus).map(([k, v]) => `+${v} ${NOME_ATR[k]}`).join(' · ');
    const acoes = c.acoes.map((a) => G.dados.acoes[a].nome).join(', ');
    return `<div class="evolucao ${ok ? 'pronta' : ''}">
      <div class="mini">${retrato(id, c.nome, null, e.aparencia)}</div>
      <div><b>${c.nome}</b><div class="pequeno fraco">${c.desc}</div>
        <div class="pequeno mt" style="margin-top:6px">${bonus}${acoes ? ` · libera <span class="ouro">${acoes}</span>` : ''}</div>
        <button class="peq mt" data-a="evoluir" data-v="${id}" ${ok ? '' : 'disabled'}>${ok ? `Tornar-se ${c.nome}` : `Nível ${c.nivel}`}</button></div>
    </div>`;
  }).join('');
  const prox = e.derivado.evolucoes.length ? '' : e.despertado
    ? '<p class="pequeno fraco">A Marca do Juramento queima em você: a Fúria da Marca está liberada.</p>'
    : `<p class="pequeno fraco">Caminho completo por agora. No nível ${N.eclipse}, a história leva ao Eclipse… e ao que vem depois.</p>`;
  return `<div class="painel"><div class="linha entre"><h3>Caminho</h3><span class="pequeno">${etapas}</span></div>
    ${opcoes ? `<div class="evolucoes">${opcoes}</div>` : prox}</div>`;
}

// Galeria de retratos (estilo Tanoth). G.galeria = retrato em destaque; G.apCriacao = logo após criar a conta.
function modalRetratos() {
  const e = G.est, R = G.dados.retratos, N = G.dados.estagios_retrato, C = G.dados.classes;
  const meus = Object.keys(R).filter((k) => !R[k].preco || (e.retratos || []).includes(k));
  const sel = G.galeria in R ? G.galeria : e.aparencia.retrato;
  const r = R[sel], tenho = meus.includes(sel), atual = sel === e.aparencia.retrato;
  const cartoes = Object.entries(R).map(([k, x]) => `
    <button class="ret-cartao ${k === sel ? 'sel' : ''} ${meus.includes(k) ? '' : 'bloq'}" data-a="retrato-ver" data-v="${k}">
      <div class="mini">${retratoJogador(e.classe, { retrato: k, nivel: e.nivel })}</div>
      <span>${x.nome}</span>
      <small>${k === e.aparencia.retrato ? '<b class="ouro">em uso</b>' : meus.includes(k) ? 'seu' : `${x.preco} ${IC.lagrima}`}</small>
    </button>`).join('');
  // evolução da pessoa em destaque: recruta + estágios de cada classe
  const minhaLinha = linhaDaClasse(e.classe);
  const celula = (classe, est, nivelMin, rotulo) => {
    const livre = e.nivel >= nivelMin && (classe === 'recruta' || minhaLinha === classe);
    const motivo = classe !== 'recruta' && minhaLinha !== 'recruta' && minhaLinha !== classe ? 'outra classe' : `nível ${nivelMin}`;
    return `<div class="ret-est ${livre ? '' : 'bloq'}" title="${rotulo}">
      <div class="mini">${retratoJogador(classe, { retrato: sel, nivel: nivelMin, estagio: est })}</div>
      <small>${livre ? rotulo : '🔒 ' + motivo}</small></div>`;
  };
  const linhas = ['guerreiro', 'arqueiro', 'mago', 'assassino'].map((c) => `
    <div class="ret-linha"><span class="rotulo">${C[c].nome}</span>${N.map((n, i) => celula(c, i + 1, n, `${['I', 'II', 'III', 'IV', 'V'][i]} · nv ${n}`)).join('')}</div>`).join('');
  const acao = tenho
    ? (atual && !G.apCriacao ? '<span class="fraco pequeno">Este é o seu retrato atual.</span>'
      : `<button data-a="retrato-usar" data-v="${sel}">${G.apCriacao ? 'Começar a jornada' : 'Usar este retrato'}</button>`)
    : `<button class="ouro-btn" data-a="retrato-comprar" data-v="${sel}">Comprar por ${r.preco} ${IC.lagrima}</button>
       <span class="pequeno fraco">Você tem ${e.lagrimas} ${IC.lagrima}</span>`;
  const html = `<h2>${G.apCriacao ? 'Escolha seu retrato' : 'Retratos'}</h2>
    <div class="ret-grade">
      <div>
        <div class="retrato">${retratoJogador(e.classe, { retrato: sel, nivel: e.nivel })}</div>
        <h3 style="margin:10px 0 2px">${r.nome}</h3>
        <p class="pequeno fraco">${r.preco ? 'Retrato exclusivo do Mercado Negro.' : 'Grátis.'} O retrato muda sozinho quando você escolhe a classe e sobe de nível.</p>
        <div class="linha mt" style="gap:10px;align-items:center">${acao}</div>
      </div>
      <div>
        <div class="ret-cartoes">${cartoes}</div>
        <div class="rotulo mt">Evolução de ${r.nome}</div>
        <div class="ret-evol"><div class="ret-linha"><span class="rotulo">Recruta</span>${celula('recruta', 0, 1, 'nv 1')}</div>${linhas}</div>
      </div>
    </div>`;
  const aberto = $('#modal .ap-conteudo');
  if (aberto) aberto.innerHTML = html;
  else { modal(`<div class="ap-conteudo">${html}</div>`); $('#modal').classList.add('largo'); }
}

// ------------------------------------------------------------ missões

TELAS.missoes = () => {
  const e = G.est, d = e.derivado;
  const rid = e.missao?.regiao_id || e.ofertas[0]?.regiao_id || 'valmora';
  const reg = regiaoInfo(rid), regiao = reg.nome;
  let cap;
  if (d.capitulo) {
    const c = d.capitulo, ok = e.nivel >= c.nivel;
    cap = `<div class="painel capitulo">
      <div class="lutador" style="grid-template-columns:76px minmax(0,1fr);margin-bottom:12px">
        <div class="mini">${retrato('monstro', c.chefe, `chefes/${slug(c.chefe)}`)}</div>
        <div><div class="rotulo">${c.ato}</div><h2 style="margin:2px 0">Capítulo ${e.capitulo + 1} · ${c.titulo}</h2><span class="fraco pequeno">nível ${c.nivel}+ · chefe: ${esc(c.chefe)}</span></div>
      </div>
      <div class="historia">${esc(c.intro)}</div>
      <div class="linha mt"><button data-a="capitulo" ${!ok || e.missao || e.trabalho ? 'disabled' : ''}>Enfrentar ${esc(c.chefe)}</button>
      <span class="fraco pequeno">20 de fôlego · chefe dropa item Raro ou melhor${!ok ? ` · <span class="sangue">requer nível ${c.nivel}</span>` : ''}</span></div>
    </div>`;
  } else {
    cap = '<div class="painel capitulo"><h2>Ato I concluído</h2><p>A voz do Bispo ainda ecoa. Novos capítulos virão.</p></div>';
  }
  let corpo;
  if (e.missao) {
    const m = e.missao, pronto = agora() >= m.fim;
    corpo = `<div class="painel">
      <div class="linha entre"><h2>Em missão: ${esc(m.inimigo)}</h2><span class="fraco">nv ${m.nivel_inimigo}</span></div>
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
      <div class="painel hover">
        <div class="lutador" style="grid-template-columns:64px minmax(0,1fr)">
          <div class="mini" style="width:64px;height:84px">${retrato('monstro', o.inimigo, arteVar(`inimigos/${slug(o.inimigo)}`, o.id))}</div>
          <div><h3 style="margin:0">${esc(o.inimigo)}</h3><span class="fraco pequeno">nível ${o.nivel_inimigo}</span></div>
        </div>
        <p class="pequeno mt">${esc(o.texto)}</p>
        <div class="chips" style="grid-template-columns:repeat(2,minmax(0,1fr))">
          <div class="chip"><span class="rotulo">Duração</span>${fmtMin(o.duracao)}</div>
          <div class="chip"><span class="rotulo">Fôlego</span>${o.folego}</div>
          <div class="chip"><span class="rotulo">Ouro</span>${IC.ouro} ${fmt(o.ouro)}</div>
          <div class="chip"><span class="rotulo">XP / item</span>${fmt(o.xp)} · ${Math.round(o.chance_item * 100)}%</div>
        </div>
        <button class="mt" style="width:100%" data-a="missao-iniciar" data-v="${o.id}" ${e.folego < o.folego ? 'disabled' : ''}>Aceitar contrato</button>
      </div>`).join('')}</div>
      <div class="linha mt"><span class="fraco pequeno">Não gostou dos contratos?</span>
        <button class="peq ouro-btn" data-a="premium" data-v="ofertas">Novos contratos · ${G.dados.premium.ofertas.custo} ${IC.lagrima}</button>
        ${e.folego < 20 ? `<button class="peq ouro-btn" data-a="premium" data-v="folego">Recarregar fôlego · ${G.dados.premium.folego.custo} ${IC.lagrima}</button>` : ''}</div>`;
  }
  return `${banner('Missões', `Região: ${esc(regiao)}. Aceite um contrato, espere o tempo passar e cobre a cabeça.`, reg.tema, DETALHE_REGIAO[rid], '', `cenas/${rid}`)}
    ${cap}<div class="mt">${corpo}</div>`;
};

// ------------------------------------------------------------ trabalho

TELAS.trabalho = () => {
  const e = G.est, D = G.dados;
  const topo = banner('Trabalho', 'Deixe o personagem trabalhando enquanto você vive a sua vida.' + (D.escala !== 1 ? ` Modo teste: 1 hora de jogo = ${fmtT(3600 / D.escala)}.` : ''), 'noite', 'ruinas', '', 'cenas/trabalho');
  if (e.trabalho) {
    const t = e.trabalho, pronto = agora() >= t.fim;
    return `${topo}<div class="painel">
      <h2>${D.trabalhos[t.id].nome} · ${t.horas}h</h2><p>${D.trabalhos[t.id].desc}</p>
      ${barraTempo(t.inicio, t.fim)}
      <p class="mt">Pagamento: ${IC.ouro} <b>${fmt(t.ouro)}</b></p>
      <div class="linha">${pronto ? '<button data-a="trabalho-concluir">Receber pagamento</button>'
        : `<button class="ouro-btn" data-a="premium" data-v="acelerar">Terminar agora · ${e.derivado.custo_acelerar} ${IC.lagrima}</button>
           <button class="sec" data-a="trabalho-cancelar">Largar o trabalho (sem pagamento)</button>`}</div></div>`;
  }
  const cards = Object.entries(D.trabalhos).map(([id, t]) => {
    const ok = e.nivel >= t.nivel;
    return `<div class="painel hover"><h3>${t.nome}</h3><p class="pequeno fraco">${t.desc}</p>
      <div class="num-grande">${IC.ouro} ${fmt(e.derivado.ouro_hora[id])}<span class="fraco pequeno"> / hora</span></div>
      <div class="linha mt"><select id="h-${id}" aria-label="Horas">${[1, 2, 3, 4, 5, 6, 7, 8].map((h) => `<option value="${h}">${h}h</option>`).join('')}</select>
      <button data-a="trabalho-iniciar" data-v="${id}" ${!ok || e.missao ? 'disabled' : ''}>${ok ? 'Trabalhar' : `Nível ${t.nivel}`}</button></div></div>`;
  }).join('');
  return `${topo}<div class="grade g3">${cards}</div>`;
};

// ------------------------------------------------------------ roteiro

TELAS.roteiro = () => {
  const e = G.est, A = G.dados.acoes, lib = e.derivado.acoes;
  const opcoes = (sel) => lib.map((k) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${A[k].nome}</option>`).join('');
  const quemLibera = (k) => k === 'marca' ? 'o Eclipse (nível 100)' : Object.values(G.dados.classes).filter((c) => c.acoes.includes(k)).map((c) => c.nome).join(', ');
  return `${banner('Roteiro de Combate', 'Toda luta automática segue este roteiro: missões, chefes, duelos e as emboscadas que você sofre offline.', 'sangue', 'ruinas', '', 'cenas/roteiro')}
  <div class="painel">
    <div class="roteiro">${e.roteiro.map((a, i) => `<label>Round <b>${i + 1}</b><select id="r-${i}">${opcoes(a)}</select></label>`).join('')}</div>
    <div class="linha mt">
      <span>Depois do round 6:</span><select id="r-padrao" aria-label="Ação padrão">${opcoes(e.padrao)}</select>
    </div>
    <div class="linha mt">
      <label class="linha" style="gap:8px"><input type="checkbox" id="r-ativa" ${e.regra.ativa ? 'checked' : ''}> Regra de emergência:</label>
      <span>se a vida cair abaixo de</span>
      <select id="r-limite" aria-label="Limite de vida">${[10, 20, 30, 40, 50, 60, 70].map((v) => `<option ${v === e.regra.limite ? 'selected' : ''}>${v}</option>`).join('')}</select><span>%, usar</span>
      <select id="r-acao" aria-label="Ação de emergência">${opcoes(e.regra.acao)}</select><span class="fraco pequeno">(uma vez por luta)</span>
    </div>
    <button class="mt" data-a="salvar-roteiro">Salvar roteiro</button>
  </div>
  <h2 class="mt">Ações</h2>
  <div class="acoes-ajuda">${Object.entries(A).map(([k, a]) => `<div class="painel" style="${lib.includes(k) ? '' : 'opacity:.55'}"><b class="ouro">${a.nome}</b><div class="pequeno">${a.desc}</div>
    ${lib.includes(k) ? '' : `<div class="pequeno fraco mt" style="margin-top:6px">Bloqueada · liberada por: ${quemLibera(k)}</div>`}</div>`).join('')}</div>
  <div class="painel mt pequeno"><b class="ouro">Quem ganha de quem:</b> Golpe Pesado quebra a Defesa · Esquiva anula o Golpe Pesado e contra-ataca ·
  Defesa anula Ataque e Fúria · Bola de Fogo atravessa a Esquiva · Disparo atravessa a Defesa · Golpe Furtivo pune quem ataca · Fúria é arriscada (você recebe +25%). Se ninguém cair em 12 rounds, vence quem tiver mais % de vida.</div>`;
};

// ------------------------------------------------------------ duelos offline

TELAS.duelos = () => {
  const e = G.est, A = G.dados.acoes, cd = e.duelos.cooldown_ate - agora();
  const cards = e.duelos.oponentes.map((o) => `
    <div class="painel hover">
      <div class="lutador" style="grid-template-columns:64px minmax(0,1fr)">
        <div class="mini" style="width:64px;height:84px">${retrato(o.classe, o.nome, null, o.aparencia)}</div>
        <div><h3 style="margin:0;color:#fff">${esc(o.nome)}</h3>
          <div class="fraco pequeno">${G.dados.classes[o.classe].nome} · nv ${o.nivel}</div>
          <div class="pequeno">${IC.honra} ${fmt(o.honra)} honra</div></div>
      </div>
      <div class="chips mt" style="grid-template-columns:repeat(2,minmax(0,1fr))">
        <div class="chip"><span class="rotulo">Vida</span>${fmt(o.stats.max_hp)}</div>
        <div class="chip"><span class="rotulo">Dano</span>${o.stats.dano[0]}–${o.stats.dano[1]}</div>
        <div class="chip"><span class="rotulo">Armadura</span>${o.stats.armadura}</div>
        <div class="chip"><span class="rotulo">AGI / VON</span>${o.stats.agi} / ${o.stats.von}</div>
      </div>
      <div class="mt pequeno">${o.roteiro
        ? `<b class="ouro">Roteiro:</b> ${o.roteiro.map((a, i) => `${i + 1}. ${A[a].nome}`).join(' · ')}`
        : `<button class="peq ouro-btn" data-a="espionar" data-v="${o.id}">Espionar roteiro · 1 ${IC.lagrima}</button>`}</div>
      <button class="mt" style="width:100%" data-a="duelo" data-v="${o.id}" ${cd > 0 ? 'disabled' : ''}>${icone('duelos', 'class="ic" style="stroke:#fff;fill:none;stroke-width:2"')} Desafiar</button>
    </div>`).join('');
  return `${banner('Duelos de Sangue', 'Seu roteiro contra o roteiro deles. Vencer rouba ouro e dá honra. Offline, outros podem te emboscar.', 'sangue', 'arvores', '', 'cenas/duelos')}
    <div class="linha">${cd > 0 ? `<span>Recuperando: <b data-falta="${e.duelos.cooldown_ate}"></b></span>
      <button class="peq ouro-btn" data-a="premium" data-v="duelo">Sede de Sangue · ${G.dados.premium.duelo.custo} ${IC.lagrima}</button>` : '<span class="verde">Pronto para duelar.</span>'}
      <button class="peq sec" data-a="ir" data-v="roteiro">Editar meu roteiro</button></div>
    <div class="grade auto mt">${cards}</div>`;
};

// ------------------------------------------------------------ ferreiro

TELAS.ferreiro = () => {
  const e = G.est, D = G.dados;
  const itens = e.loja.itens.map((it) => itemHtml(it,
    `<button class="peq ouro-btn" data-a="loja-comprar" data-v="${it.id}" ${e.ouro < it.preco ? 'disabled' : ''}>Comprar · ${IC.ouro} ${fmt(it.preco)}</button>`)).join('') || '<p class="fraco">Sem peças agora.</p>';
  const cons = Object.entries(D.consumiveis).map(([k, c]) => `
    <div class="painel"><div class="linha entre"><b>${c.nome}</b><span class="fraco pequeno">você tem ${e.consumiveis[k] || 0}</span></div><div class="pequeno fraco">${c.desc}</div>
    <button class="peq ouro-btn mt" data-a="consumivel-comprar" data-v="${k}" ${e.ouro < e.derivado.precos_consumiveis[k] ? 'disabled' : ''}>Comprar · ${IC.ouro} ${fmt(e.derivado.precos_consumiveis[k])}</button></div>`).join('');
  return `${banner('Ferreiro', `Peças novas a cada ${fmtMin(120)}. Venda o que não usa na tela do Personagem.`, 'arena', 'ruinas',
    `<button class="peq ouro-btn mt" data-a="premium" data-v="loja">Subornar o ferreiro (novas peças) · ${D.premium.loja.custo} ${IC.lagrima}</button>`, 'cenas/ferreiro')}
    <div class="slots">${itens}</div>
    <h2 class="mt">Consumíveis</h2><div class="grade auto">${cons}</div>`;
};

// ------------------------------------------------------------ mercado negro (premium)

TELAS.mercado = () => {
  const e = G.est, D = G.dados;
  const pacotes = D.pacotes.map((p, i) => `
    <div class="painel hover" style="text-align:center${i === 2 ? ';border-color:rgba(226,180,90,.5);box-shadow:0 0 0 1px rgba(226,180,90,.3),0 14px 34px rgba(0,0,0,.5)' : ''}">
      ${i === 2 ? '<div class="pequeno ouro" style="font-weight:700">Mais vendido</div>' : ''}
      <div>${IC.lagrima.replace('class="ic"', 'class="ic" style="width:52px;height:52px;filter:drop-shadow(0 0 12px rgba(255,60,60,.6))"')}</div>
      <div class="num-grande">${p.qtd}</div><div class="fraco pequeno">Lágrimas de Sangue</div>
      ${p.tag ? `<div class="ouro pequeno" style="font-weight:700">${p.tag} de bônus</div>` : '<div class="pequeno">&nbsp;</div>'}
      <button class="ouro-btn mt" style="width:100%" data-a="lagrimas-comprar" data-v="${p.id}">${p.preco}</button>
    </div>`).join('');
  const servicos = Object.entries(D.premium).map(([k, s]) => `
    <div class="painel hover"><b class="ouro">${s.nome}</b><div class="pequeno fraco">${s.desc}</div>
      <button class="peq ouro-btn mt" data-a="premium" data-v="${k}" ${e.lagrimas < s.custo ? 'disabled' : ''}>${s.custo} ${IC.lagrima}</button></div>`).join('');
  return `${banner('Mercado Negro', 'Lágrimas de Sangue: a moeda que compra tempo.' + (e.derivado.pacto ? ` Pacto Sombrio ativo até ${new Date(e.premium.pacto_ate * 1000).toLocaleDateString('pt-BR')}.` : ''), 'catedral', 'catedral', '', 'cenas/mercado')}
    <div class="painel pequeno" style="border-color:rgba(226,180,90,.35)">Protótipo: os pacotes <b>não cobram nada</b> e creditam as Lágrimas direto, para teste.
      Na versão real entram Pix e cartão por um provedor de pagamento, e o crédito só acontece após a confirmação dele.</div>
    <div class="grade auto mt">${pacotes}</div>
    <h2 class="mt">Serviços</h2><div class="grade auto">${servicos}</div>`;
};

// ------------------------------------------------------------ crônica

TELAS.cronica = () => {
  const e = G.est, D = G.dados;
  const caps = D.capitulos.slice(0, e.capitulo).map((c, i) => `<div class="painel"><h3>Capítulo ${i + 1} · ${c.titulo}</h3><div class="historia">${esc(c.fim)}</div></div>`).join('');
  const rel = e.relatorios.map((r) => `<tr><td class="fraco pequeno" style="white-space:nowrap">${new Date(r.ts * 1000).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</td>
    <td class="${r.vitoria === true ? '' : r.vitoria === false ? 'sangue' : 'fraco'}">${esc(r.texto)}</td></tr>`).join('');
  return `${banner('Crônica', 'O que aconteceu até aqui, e o que aconteceu enquanto você não estava.', 'noite', 'ruinas', '', 'cenas/cronica')}
    <div class="painel"><h3>Prólogo</h3><div class="historia">${esc(D.prologo)}</div></div>
    <div class="grade mt">${caps}</div>
    <h2 class="mt">Relatórios</h2><div class="painel"><table>${rel || '<tr><td>Nada ainda.</td></tr>'}</table></div>`;
};

// ------------------------------------------------------------ ranking

TELAS.ranking = () => {
  if (!G.ranking) { carregarRanking(); return banner('Ranking de Honra', 'Carregando…', 'arena', 'arena'); }
  const linhas = G.ranking.linhas.map((l, i) => `<tr class="${!l.npc && l.nome === G.est.nome ? 'eu' : ''}">
    <td class="num">${i < 3 ? `<b class="ouro">${i + 1}</b>` : i + 1}</td><td><b>${esc(l.nome)}</b>${l.npc ? ' <span class="fraco pequeno">(npc)</span>' : ''}</td>
    <td>${G.dados.classes[l.classe]?.nome || ''}</td><td class="num">${l.nivel}</td><td class="num">${fmt(l.honra)}</td></tr>`).join('');
  return `${banner('Ranking de Honra', `Na arena agora: ${G.ranking.arena_online}`, 'arena', 'arena', '', 'cenas/ranking')}
    <div class="painel"><table><thead><tr><th class="num">#</th><th>Nome</th><th>Classe</th><th class="num">Nível</th><th class="num">Honra</th></tr></thead><tbody>${linhas}</tbody></table></div>`;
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
      <div class="lutador" id="lut-a"><div class="mini">${retrato(G.est.classe, l.a.nome, null, G.est.aparencia)}</div>
        <div><h3>${esc(l.a.nome)} <span class="fraco pequeno">nv ${l.a.nivel}</span></h3>${barra(l.a.max_hp, l.a.max_hp, 'grossa')}</div></div>
      <div class="vs">VS</div>
      <div class="lutador dir" id="lut-b"><div class="mini">${retrato(L.classeB || 'monstro', l.b.nome, L.chaveB, L.apB)}</div>
        <div><h3>${esc(l.b.nome)} <span class="fraco pequeno">nv ${l.b.nivel}</span></h3>${barra(l.b.max_hp, l.b.max_hp, 'grossa')}</div></div>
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
  if (g.dreno) s += ` <span class="verde">(drenou ${g.dreno})</span>`;
  if (cura) s += ` <span class="verde">+${cura} vida</span>`;
  if (g.veneno) s += ' <span style="color:#b8ff3d">(envenenado)</span>';
  return s;
}

// número de dano subindo em cima do lutador
function flutuar(el, texto, tipo = '') {
  if (!el) return;
  const s = document.createElement('span');
  s.className = 'dano-flutuante ' + tipo;
  s.textContent = texto;
  el.appendChild(s);
  setTimeout(() => s.remove(), 1000);
}
function tremer(el) { if (!el) return; el.classList.remove('treme'); void el.offsetWidth; el.classList.add('treme'); }

function iniciarAnimacaoLuta() {
  const L = G.luta, l = L.res.luta;
  let i = 0;
  clearInterval(G.animLuta);
  const passo = (animar = true) => {
    if (i >= l.rounds.length) { clearInterval(G.animLuta); fimLuta(); return; }
    const r = l.rounds[i++];
    const log = $('#log-luta');
    if (!log) { clearInterval(G.animLuta); return; }
    const div = document.createElement('div');
    div.innerHTML = `<span class="r">R${r.r}</span>${descreverGolpe(l.a.nome, r.acao_a, r.golpe_a, r.cura_a, l.b.nome)}<br>
      <span class="r"></span>${descreverGolpe(l.b.nome, r.acao_b, r.golpe_b, r.cura_b, l.a.nome)}`;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    $('#lut-a .barra').outerHTML = barra(r.hp_a, l.a.max_hp, 'grossa');
    $('#lut-b .barra').outerHTML = barra(r.hp_b, l.b.max_hp, 'grossa');
    if (!animar) return;
    const [ea, eb] = [$('#lut-a'), $('#lut-b')];
    if (r.golpe_b.dano) { tremer(ea); flutuar(ea, '-' + r.golpe_b.dano, r.golpe_b.crit ? 'crit' : ''); } else if (r.golpe_b.esquivou) flutuar(ea, 'esquivou', 'miss');
    if (r.golpe_a.dano) { tremer(eb); flutuar(eb, '-' + r.golpe_a.dano, r.golpe_a.crit ? 'crit' : ''); } else if (r.golpe_a.esquivou) flutuar(eb, 'esquivou', 'miss');
    if (r.cura_a) setTimeout(() => flutuar(ea, '+' + r.cura_a, 'cura'), 250);
    if (r.cura_b) setTimeout(() => flutuar(eb, '+' + r.cura_b, 'cura'), 250);
    if (r.veneno_a) setTimeout(() => flutuar(ea, '-' + r.veneno_a, 'veneno'), 450);
    if (r.veneno_b) setTimeout(() => flutuar(eb, '-' + r.veneno_b, 'veneno'), 450);
  };
  G.pularLuta = () => { clearInterval(G.animLuta); while (i < l.rounds.length) passo(false); fimLuta(); };
  G.animLuta = setInterval(passo, 850);
  passo();
}

function fimLuta() {
  const L = G.luta, res = L.res;
  if (!$('#fim-luta') || $('#fim-luta').innerHTML) return;
  $('#pular')?.remove();
  const premios = [];
  if (res.ouro) premios.push(`<span class="recurso">${IC.ouro}<b>+${fmt(res.ouro)}</b> ouro</span>`);
  if (res.xp) premios.push(`<span class="recurso"><b>+${fmt(res.xp)}</b> XP</span>`);
  if (res.honra) premios.push(`<span class="recurso">${IC.honra}<b>${res.honra > 0 ? '+' : ''}${res.honra}</b> honra</span>`);
  if (res.subiu) premios.push(`<span class="recurso"><b class="ouro">Nível ${G.est.nivel}!</b></span>`);
  $('#fim-luta').innerHTML = `
    <div class="resultado ${res.venceu ? 'vit' : 'der'}">
      <h2>${res.venceu ? 'Vitória' : 'Derrota'}</h2>
      <div class="premios">${premios.join('') || (res.venceu ? '' : '<span class="fraco">Você escapa por pouco, sangrando.</span>')}</div>
      ${res.item ? `<div style="max-width:380px;margin:0 auto 12px;text-align:left">${itemHtml(res.item)}</div>
        ${res.item_guardado === false ? '<p class="fraco pequeno">Mochila cheia: o item foi vendido automaticamente.</p>' : ''}` : ''}
      ${res.capitulo && res.venceu ? `<div class="historia" style="text-align:left;margin:12px auto;max-width:640px">${esc(res.capitulo.fim)}</div>` : ''}
      <button data-a="ir" data-v="${L.voltar}">Continuar</button>
    </div>`;
}

function mostrarLuta(res, titulo, voltar, classeB = 'monstro', chaveB = null, apB = null) {
  G.luta = { res, titulo, voltar, classeB, chaveB, apB };
  G.tela = 'luta';
  render();
}
