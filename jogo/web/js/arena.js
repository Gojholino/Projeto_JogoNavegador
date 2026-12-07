// Arena ao vivo: cliente WebSocket.
'use strict';

const AR = { ws: null, fase: 'lobby', v: null, round: 0, prazoAte: 0, enviada: false, jog: { atk: null, def: null, item: null }, log: [], fim: null };

function arenaEntrar() {
  if (AR.ws) return;
  const proto = location.protocol === 'https:' ? 'wss' : 'ws';
  const ws = new WebSocket(`${proto}://${location.host}/ws/arena?token=${encodeURIComponent(API.token)}`);
  Object.assign(AR, { ws, fase: 'fila', v: null, round: 0, log: [], fim: null });
  ws.onmessage = (ev) => arenaMsg(JSON.parse(ev.data));
  ws.onclose = () => {
    AR.ws = null;
    if (AR.fase !== 'fim') { AR.fase = 'lobby'; if (G.tela === 'arena') render(); }
  };
  render();
}

function arenaMsg(m) {
  if (m.tipo === 'erro') { aviso(m.erro, true); return; }
  if (m.tipo === 'fila') AR.fase = 'fila';
  if (m.tipo === 'inicio') { AR.fase = 'luta'; AR.v = m; AR.log = []; }
  if (m.tipo === 'round') {
    AR.round = m.n; AR.prazoAte = Date.now() + m.prazo * 1000; AR.enviada = false;
    AR.jog.item = null;
  }
  if (m.tipo === 'resultado') {
    AR.v = { ...AR.v, ...m };
    const Z = G.dados.zonas, I = G.dados.consumiveis;
    const lado = (quem, j, g, cura, alvo) => {
      let s = `<b>${esc(quem)}</b> atacou ${Z[j.atk]} e defendeu ${Z[j.def]}${j.item ? ` · usou <span class="ouro">${I[j.item].nome}</span>` : ''}`;
      if (g.dano) s += ` → <span class="sangue">${g.dano}</span>${g.crit ? ' <b class="ouro">CRÍTICO</b>' : ''}${g.bloqueado ? ' <span class="fraco">(bloqueado)</span>' : ''}${g.lento ? ' <span class="fraco">(alvo lento)</span>' : ''}`;
      else s += ` → <span class="fraco">${esc(alvo)} ${g.evento || 'evitou'}</span>`;
      if (cura) s += ` <span class="verde">+${cura} vida</span>`;
      return s;
    };
    AR.log.unshift(`<span class="r">R${m.n}</span>${lado('Você', m.minha, m.meu_golpe, m.minha_cura, m.oponente.nome)}<br>
      <span class="r" style="visibility:hidden">R</span>${lado(m.oponente.nome, m.dele, m.golpe_dele, m.cura_dele, 'Você')}`);
    AR.ultimo = m;
  }
  if (m.tipo === 'fim') {
    AR.fase = 'fim'; AR.fim = m;
    carregarEstado().then(() => { if (G.tela === 'arena') render(); });
  }
  if (G.tela === 'arena') render();
}

function arenaJogar() {
  if (!AR.jog.atk || !AR.jog.def) { aviso('Escolha onde atacar e onde defender.', true); return; }
  AR.ws.send(JSON.stringify({ tipo: 'jogada', ...AR.jog }));
  AR.enviada = true;
  render();
}

TELAS.arena = () => {
  const e = G.est, Z = G.dados.zonas, I = G.dados.consumiveis;
  const topo = (t) => banner('Arena ao Vivo', t, 'arena', 'arena', '', 'cenas/arena');
  if (AR.fase === 'lobby') {
    return `${topo('PvP em tempo real. A cada round, você e o adversário escolhem ao mesmo tempo onde atacar, onde defender e se usam um item.')}
    <div class="grade g3">
      <div class="painel"><div class="linha" style="gap:10px">${icone('cabeca', 'class="ic" style="width:28px;height:28px;stroke:var(--ouro);fill:none;stroke-width:1.7"')}<h3 style="margin:0">Cabeça</h3></div><p class="pequeno fraco mt">+35% de dano, mais difícil de acertar.</p></div>
      <div class="painel"><div class="linha" style="gap:10px">${icone('tronco', 'class="ic" style="width:28px;height:28px;stroke:var(--ouro);fill:none;stroke-width:1.7"')}<h3 style="margin:0">Tronco</h3></div><p class="pequeno fraco mt">Dano normal. O golpe seguro.</p></div>
      <div class="painel"><div class="linha" style="gap:10px">${icone('pernas', 'class="ic" style="width:28px;height:28px;stroke:var(--ouro);fill:none;stroke-width:1.7"')}<h3 style="margin:0">Pernas</h3></div><p class="pequeno fraco mt">−20% de dano, acerta mais e deixa o alvo lento por 2 rounds.</p></div>
    </div>
    <div class="painel mt">
      <p>Acertar a zona que o outro está defendendo = golpe bloqueado, e quem bloqueou revida com <b class="ouro">+30%</b> no round seguinte. Até 3 itens por luta.</p>
      <div class="chips">${Object.entries(I).map(([k, c]) => `<div class="chip"><span class="rotulo">${c.nome}</span><b>${e.consumiveis[k] || 0}</b></div>`).join('')}</div>
      <p class="fraco pequeno mt">Se ninguém entrar na fila em alguns segundos, você enfrenta um bot (aparece marcado). Para PvP de verdade, abra outra janela anônima com outra conta.</p>
      <button data-a="arena-entrar">Entrar na fila</button>
    </div>`;
  }
  if (AR.fase === 'fila') return `${topo('Procurando adversário… A Marca lateja. Alguém está vindo.')}<div class="painel"><div class="barra tempo"><i style="width:100%;animation:pulsa 1.2s infinite"></i></div></div>`;
  if (AR.fase === 'fim') {
    const f = AR.fim;
    return `${topo('')}<div class="painel resultado ${f.venceu ? 'vit' : 'der'}">
      <h2>${f.venceu ? 'Vitória' : 'Derrota'}</h2>
      <div class="premios"><span class="recurso">${IC.honra}<b>${f.honra > 0 ? '+' : ''}${f.honra}</b> honra</span>${f.ouro ? `<span class="recurso">${IC.ouro}<b>+${fmt(f.ouro)}</b> ouro</span>` : ''}</div>
      <button data-a="arena-lobby">Voltar</button></div>
      <div class="painel log log-arena mt">${AR.log.map((l) => `<div>${l}</div>`).join('')}</div>`;
  }
  const v = AR.v, eu = v.eu, op = v.oponente;
  const zonaBtns = (tipo) => Object.entries(Z).map(([k, n]) =>
    `<button class="${AR.jog[tipo] === k ? 'sel' : 'sec'}" data-a="arena-zona" data-t="${tipo}" data-v="${k}" ${AR.enviada ? 'disabled' : ''}>${icone(k)}${n}</button>`).join('');
  const itens = Object.entries(I).map(([k, c]) => {
    const n = eu.itens[k] || 0;
    return `<button class="peq ${AR.jog.item === k ? 'ouro-btn' : 'sec'}" data-a="arena-item" data-v="${k}" ${!n || !eu.itens_restantes || AR.enviada ? 'disabled' : ''}>${c.nome} (${n})</button>`;
  }).join('');
  const ult = AR.ultimo;
  AR.ultimo = null;
  setTimeout(() => {
    if (!ult) return;
    const [a, b] = [$('#ar-eu'), $('#ar-op')];
    if (ult.golpe_dele.dano) { tremer(a); flutuar(a, '-' + ult.golpe_dele.dano, ult.golpe_dele.crit ? 'crit' : ''); } else flutuar(a, ult.golpe_dele.evento || 'evitou', 'miss');
    if (ult.meu_golpe.dano) { tremer(b); flutuar(b, '-' + ult.meu_golpe.dano, ult.meu_golpe.crit ? 'crit' : ''); } else flutuar(b, ult.meu_golpe.evento || 'evitou', 'miss');
    if (ult.minha_cura) flutuar(a, '+' + ult.minha_cura, 'cura');
    if (ult.cura_dele) flutuar(b, '+' + ult.cura_dele, 'cura');
  }, 30);
  const estado = (f) => `${f.contra ? '<span class="ouro">Revide pronto (+30%)</span> ' : ''}${f.lento ? '<span class="sangue">Lento</span>' : ''}`;
  return `<h1>Arena · Round ${AR.round}</h1>
  <div class="painel">
    <div class="arena-topo">
      <div class="lutador" id="ar-eu"><div class="mini">${retrato(G.est.classe, eu.nome, null, G.est.aparencia)}</div>
        <div><h3>${esc(eu.nome)} <span class="fraco pequeno">nv ${eu.nivel}</span></h3>${barra(eu.hp, eu.max_hp, 'grossa')}<div class="pequeno">${estado(eu)}&nbsp;</div></div></div>
      <div class="cronometro" data-prazo="1"></div>
      <div class="lutador dir" id="ar-op"><div class="mini">${retrato(op.classe || 'monstro', op.nome, null, op.aparencia)}</div>
        <div><h3>${esc(op.nome)}${op.bot ? ' <span class="fraco pequeno">(bot)</span>' : ''} <span class="fraco pequeno">nv ${op.nivel}</span></h3>${barra(op.hp, op.max_hp, 'grossa')}<div class="pequeno">${estado(op)}&nbsp;</div></div></div>
    </div>
    <div class="grade g2 mt">
      <div><h3>Atacar</h3><div class="zonas">${zonaBtns('atk')}</div></div>
      <div><h3>Defender</h3><div class="zonas def">${zonaBtns('def')}</div></div>
    </div>
    <div class="mt"><h3>Item <span class="fraco pequeno">(restam ${eu.itens_restantes} nesta luta)</span></h3><div class="linha">${itens}</div></div>
    <div class="linha mt">
      ${AR.enviada ? '<span class="fraco">Jogada enviada. Esperando o adversário…</span>' : '<button data-a="arena-jogar">Confirmar jogada</button>'}
      <button class="sec peq" data-a="arena-desistir">Desistir</button>
    </div>
  </div>
  <div class="painel log log-arena mt">${AR.log.map((l) => `<div>${l}</div>`).join('')}</div>`;
};
