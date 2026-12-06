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
    AR.tremer = { eu: m.golpe_dele.dano > 0, ele: m.meu_golpe.dano > 0 };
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
  if (AR.fase === 'lobby') {
    return `<h1>Arena ao Vivo</h1>
    <div class="painel"><p>PvP em tempo real contra outro jogador conectado. A cada round, vocês dois escolhem <b>ao mesmo tempo</b>
    onde atacar, onde defender e se usam um item. Acertar onde o outro está defendendo = golpe bloqueado, e quem bloqueou revida com +30% no round seguinte.</p>
    <ul class="pequeno">
      <li><b>Cabeça</b>: +35% de dano, mais difícil de acertar.</li>
      <li><b>Tronco</b>: dano normal.</li>
      <li><b>Pernas</b>: −20% de dano, mais fácil de acertar, e deixa o alvo lento (esquiva pela metade por 2 rounds).</li>
      <li>Até 3 itens por luta. ${Object.entries(I).map(([k, c]) => `${c.nome}: ${e.consumiveis[k] || 0}`).join(' · ')}</li>
    </ul>
    <p class="fraco pequeno">Se ninguém entrar na fila em alguns segundos, você enfrenta um bot (aparece marcado). Para testar PvP de verdade, abra o jogo em outra janela anônima com outra conta.</p>
    <button data-a="arena-entrar">Entrar na fila</button></div>`;
  }
  if (AR.fase === 'fila') return '<h1>Arena ao Vivo</h1><div class="painel"><h3>Procurando adversário…</h3><p class="fraco">A Marca lateja. Alguém está vindo.</p></div>';
  if (AR.fase === 'fim') {
    const f = AR.fim;
    return `<h1>Arena ao Vivo</h1><div class="painel resultado ${f.venceu ? 'vit' : 'der'}">
      <h2>${f.venceu ? 'Vitória' : 'Derrota'}</h2>
      <p>${IC.honra} ${f.honra > 0 ? '+' : ''}${f.honra} honra${f.ouro ? ` · ${IC.ouro} +${fmt(f.ouro)} ouro` : ''}</p>
      <button data-a="arena-lobby">Voltar</button></div>
      <div class="painel log log-arena mt">${AR.log.map((l) => `<div>${l}</div>`).join('')}</div>`;
  }
  const v = AR.v, eu = v.eu, op = v.oponente;
  const zonaBtns = (tipo) => Object.entries(Z).map(([k, n]) =>
    `<button class="${AR.jog[tipo] === k ? 'sel' : 'sec'}" data-a="arena-zona" data-t="${tipo}" data-v="${k}" ${AR.enviada ? 'disabled' : ''}>${n}</button>`).join('');
  const itens = Object.entries(I).map(([k, c]) => {
    const n = eu.itens[k] || 0;
    return `<button class="peq ${AR.jog.item === k ? 'ouro-btn' : 'sec'}" data-a="arena-item" data-v="${k}" ${!n || !eu.itens_restantes || AR.enviada ? 'disabled' : ''}>${c.nome} (${n})</button>`;
  }).join('');
  const tremer = AR.tremer || {};
  AR.tremer = null;
  return `<h1>Arena ao Vivo · Round ${AR.round}</h1>
  <div class="painel">
    <div class="arena-topo">
      <div class="lutador ${tremer.eu ? 'treme' : ''}"><h3>${esc(eu.nome)} <span class="fraco pequeno">nv ${eu.nivel}</span></h3>${barra(eu.hp, eu.max_hp)}
        <div class="pequeno">${eu.contra ? '<span class="ouro">Revide pronto (+30%)</span> ' : ''}${eu.lento ? '<span class="sangue">Lento</span>' : ''}</div></div>
      <div class="cronometro" data-prazo="1"></div>
      <div class="lutador ${tremer.ele ? 'treme' : ''}" style="text-align:right"><h3>${esc(op.nome)}${op.bot ? ' <span class="fraco pequeno">(bot)</span>' : ''} <span class="fraco pequeno">nv ${op.nivel}</span></h3>${barra(op.hp, op.max_hp)}
        <div class="pequeno">${op.contra ? '<span class="ouro">Revide pronto</span> ' : ''}${op.lento ? '<span class="sangue">Lento</span>' : ''}</div></div>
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
