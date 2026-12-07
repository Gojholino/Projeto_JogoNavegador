// Personagem do jogador montado em camadas (o "boneco").
// Ordem: fundo > costas da classe > cabelo de trás > pescoço > roupa > cabeça > rosto > cicatriz > barba > cabelo > frente da classe.
// Cada camada pode ser trocada por uma imagem em web/img/camadas/ (mesmo enquadramento 3:4).
'use strict';

const AP_PADRAO = { sexo: 'm', pele: 'oliva', olhos: 'castanho', cabelo: 'curto', cor_cabelo: 'castanho', barba: 'rala', cicatriz: 'nenhuma' };
const TINTA = '#0b0809';

// clareia (f > 0) ou escurece (f < 0) uma cor hex
function tom(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
}

// tronco: k = largura (1 homem, .88 mulher)
function tronco(k) {
  const x = (d) => 150 + d * k;
  return `M150 214C${x(-30)} 214 ${x(-52)} 220 ${x(-70)} 230C${x(-94)} 242 ${x(-106)} 268 ${x(-110)} 300L${x(-116)} 400H${x(116)}L${x(110)} 300C${x(106)} 268 ${x(94)} 242 ${x(70)} 230C${x(52)} 220 ${x(30)} 214 150 214Z`;
}

const CABECA_M = 'M150 96C128 96 114 112 114 140C114 162 118 176 126 186C134 196 142 201 150 201C158 201 166 196 174 186C182 176 186 162 186 140C186 112 172 96 150 96Z';
const CABECA_F = 'M150 99C130 99 117 114 117 140C117 163 122 178 131 188C138 196 144 199 150 199C156 199 162 196 169 188C178 178 183 163 183 140C183 114 170 99 150 99Z';

// ---------- cabelos: [atrás, frente] ----------
const CABELOS = {
  careca: () => ['', '<path d="M132 108q18-10 36 0" stroke="#fff" stroke-opacity=".18" stroke-width="3" fill="none"/>'],
  curto: () => ['', `<path d="M113 142C110 106 128 90 150 90C172 90 190 106 187 142C183 126 177 117 168 112C162 120 146 118 138 112C128 118 118 128 113 142Z"/>
    <path d="M124 110l-6-10 12 4M146 98l-2-12 10 8M170 104l8-10-2 13" />`],
  longo: () => [`<path d="M150 88C116 88 102 112 102 150C102 200 94 242 88 282L128 266C122 232 120 200 122 172H178C180 200 178 232 172 266L212 282C206 242 198 200 198 150C198 112 184 88 150 88Z"/>`,
    '<path d="M113 150C108 108 128 88 150 88C172 88 192 108 187 150C182 124 170 108 152 104C138 110 122 124 113 150Z"/><path d="M150 92q-6 8-4 14" fill="none"/>'],
  preso: () => ['<path d="M178 116C206 136 210 196 194 244L182 240C194 196 190 150 168 126Z"/>',
    '<path d="M114 140C112 108 128 92 150 92C172 92 188 108 186 140C180 120 168 108 150 106C132 108 120 120 114 140Z"/><path d="M120 128q30-22 60 0M124 118q26-16 52 0" fill="none" stroke-opacity=".35"/>'],
  coque: () => ['', '<path d="M114 140C112 108 128 93 150 93C172 93 188 108 186 140C180 120 168 109 150 107C132 109 120 120 114 140Z"/><circle cx="150" cy="84" r="15"/><path d="M138 86q12-8 24 0" fill="none" stroke-opacity=".4"/>'],
  tranca: () => ['', `<path d="M114 140C112 108 128 92 150 92C172 92 188 108 186 140C180 120 168 108 150 106C132 108 120 120 114 140Z"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="${186 + i * 2.5}" cy="${150 + i * 19}" rx="9" ry="12" transform="rotate(-12 ${186 + i * 2.5} ${150 + i * 19})"/>`).join('')}
    <path d="M196 262l4 14" stroke-width="3"/>`],
  moicano: () => ['', '<path d="M139 106L141 70L150 58L159 70L161 106C156 102 144 102 139 106Z"/><path d="M120 120q-4 10-4 22M180 120q4 10 4 22" stroke-dasharray="2 4" fill="none" stroke-opacity=".6"/>'],
  selvagem: () => ['<path d="M150 84C108 84 94 116 94 160L80 210L104 200L92 250L122 226L126 180H174L178 226L208 250L196 200L220 210L206 160C206 116 192 84 150 84Z"/>',
    '<path d="M113 140L104 118L118 124L114 98L132 108L136 86L150 100L164 86L168 108L186 98L182 124L196 118L187 140C180 124 168 114 150 110C132 114 120 124 113 140Z"/>'],
};

// ---------- barbas ----------
const BARBAS = {
  nenhuma: '',
  rala: '<path d="M117 158C119 188 134 204 150 204C166 204 181 188 183 158C177 178 166 188 150 188C134 188 123 178 117 158Z" fill-opacity=".45"/><path d="M137 176q13-6 26 0" fill="none" stroke-width="3" stroke-opacity=".7"/>',
  bigode: '<path d="M133 176C140 169 148 171 150 174C152 171 160 169 167 176C172 184 173 192 168 196C164 186 158 181 150 181C142 181 136 186 132 196C127 192 128 184 133 176Z"/>',
  cheia: '<path d="M115 150C114 198 132 226 150 228C168 226 186 198 185 150C179 170 171 177 163 179C158 174 142 174 137 179C129 177 121 170 115 150Z"/><path d="M135 178C142 171 158 171 165 178C160 182 140 182 135 178Z"/>',
  trancada: '<path d="M115 150C114 198 132 222 150 224C168 222 186 198 185 150C179 170 171 177 163 179C158 174 142 174 137 179C129 177 121 170 115 150Z"/><path d="M135 178C142 171 158 171 165 178C160 182 140 182 135 178Z"/><path d="M144 220h12l-2 14h-8zM145 234h10l-2 14h-6zM146 248h8l-4 12z"/><path d="M143 262h14" stroke-width="3"/>',
};

// ---------- cicatrizes (desenhadas sobre o rosto) ----------
const CICATRIZES = {
  nenhuma: '',
  olho: [[131, 124, 141, 168], [[132, 134, 140, 132], [134, 150, 142, 148], [136, 162, 143, 160]]],
  bochecha: [[158, 160, 180, 178], [[164, 160, 162, 168], [172, 166, 170, 174]]],
  testa: [[132, 112, 168, 122], [[142, 110, 141, 118], [154, 113, 153, 121]]],
  boca: [[146, 176, 153, 198], [[145, 186, 154, 185]]],
};
function cicatrizSVG(id, pele) {
  const c = CICATRIZES[id];
  if (!c) return '';
  const [[x1, y1, x2, y2], pontos] = c;
  const cor = tom(pele, -0.45);
  return `<g fill="none" stroke-linecap="round"><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${tom(pele, 0.35)}" stroke-width="4.5"/>
    <path d="M${x1} ${y1}L${x2} ${y2}" stroke="${cor}" stroke-width="2"/>${pontos.map(([a, b, c2, d]) => `<path d="M${a} ${b}L${c2} ${d}" stroke="${cor}" stroke-width="1.4"/>`).join('')}</g>`;
}

// ---------- roupas por classe: { corpo, atras, frente } (luz = cor da classe) ----------
const ESPADA = '<polygon points="176,236 196,244 270,46 250,38"/><rect x="160" y="236" width="42" height="9" transform="rotate(20 181 240)"/>';
const CAJADO = (luz) => `<path d="M236 70L226 400" stroke="#2a1f24" stroke-width="8"/><circle cx="237" cy="64" r="14" fill="${luz}" filter="url(#ID-brilho)"/><circle cx="237" cy="64" r="6" fill="#fff"/>`;
const ARCO = '<path d="M236 70q52 130 0 300" fill="none" stroke-width="6"/><path d="M236 70v300" fill="none" stroke-opacity=".5"/>';
const CAPUZ = (cor) => `<path d="M104 236C100 200 118 176 150 176C182 176 200 200 196 236C182 226 166 222 150 222C134 222 118 226 104 236Z" fill="${cor}"/>`;
const OMBREIRAS = (cor) => `<ellipse cx="82" cy="236" rx="42" ry="24" fill="${cor}"/><ellipse cx="218" cy="236" rx="42" ry="24" fill="${cor}"/>
  <path d="M50 236q32-14 64 0M186 236q32-14 64 0" fill="none" stroke-opacity=".5"/>`;
const ROUPAS = {
  recruta: {
    atras: () => '<path d="M232 60L224 400" stroke="#3a2c22" stroke-width="6"/><path d="M226 66l6-26 6 26z"/>',
    corpo: (t) => `<path d="${t}" fill="#4a3d31"/><path d="M118 260v140M150 240v160M182 260v140M100 300h100M96 340h108" fill="none" stroke-opacity=".35"/><path d="M96 360h108" stroke="#2b2019" stroke-width="8"/>`,
  },
  guerreiro: {
    atras: () => `<path d="M70 236L46 400H254L230 236Z" fill="#3b3a3e"/>${ESPADA}`,
    corpo: (t) => `<path d="${t}" fill="#3e4146"/><path d="M118 250Q150 236 182 250V330Q150 346 118 330Z" fill="#555a61"/>${OMBREIRAS('#4d5259')}<path d="M144 270l6 14 6-14" fill="none"/>`,
  },
  barbaro: {
    atras: () => '<path d="M236 50L226 400" stroke="#3a2a1e" stroke-width="7"/><path d="M234 46Q272 52 268 100Q254 82 234 84Z" fill="#5d6066"/><path d="M228 46Q190 52 194 100Q208 82 228 84Z" fill="#5d6066"/>',
    corpo: (t) => `<path d="${t}" fill="#5a3a26"/><path d="M60 236L76 218L88 232L102 214L118 230L132 214L150 228L168 214L182 230L198 214L212 232L224 218L240 236L230 262H70Z" fill="#6b4b32"/><path d="M96 280l108 70M204 280L96 350" stroke="#2a1d14" stroke-width="5"/>`,
    frente: () => '<path d="M124 150l14 4M124 158l14 3M162 154l14-4M162 161l14-3" stroke="#8e1b1b" stroke-width="3"/>',
  },
  paladino: {
    atras: (luz) => `<circle cx="150" cy="146" r="72" fill="none" stroke="${luz}" stroke-width="4" stroke-opacity=".8" filter="url(#ID-brilho)"/>`,
    corpo: (t) => `<path d="${t}" fill="#6b6a6c"/>${OMBREIRAS('#8a8678')}<path d="M122 250H178V400H122Z" fill="#d9d2c2"/><circle cx="150" cy="300" r="16" fill="none" stroke="#b08a3a" stroke-width="3"/><path d="M150 278v-8M150 330v-8M128 300h-8M180 300h-8" stroke="#b08a3a" stroke-width="3"/>`,
  },
  arqueiro: {
    atras: () => ARCO,
    corpo: (t) => `<path d="${t}" fill="#3f3a2a"/>${CAPUZ('#4a4532')}<path d="M100 250L210 370" stroke="#2a2418" stroke-width="9"/><path d="M118 270v100M182 270v100" fill="none" stroke-opacity=".3"/>`,
  },
  patrulheiro: {
    atras: () => `<path d="M64 240L40 400H260L236 240Z" fill="#2c3b2a"/>${ARCO}`,
    corpo: (t) => `<path d="${t}" fill="#3c3a2a"/><path d="M76 238L90 222L104 236L118 220L132 234L150 222L168 234L182 220L196 236L210 222L224 238L214 262H86Z" fill="#6e6a62"/><path d="M100 262L210 380" stroke="#2a2418" stroke-width="8"/>`,
  },
  atirador: {
    atras: () => '<path d="M236 74V210" stroke="#3a2c22" stroke-width="9"/><path d="M196 96Q236 62 276 96" fill="none" stroke="#4d5259" stroke-width="7"/><path d="M196 96L236 116L276 96" fill="none" stroke="#c8c0b0" stroke-width="1.5"/>',
    corpo: (t) => `<path d="${t}" fill="#2c3440"/><path d="M150 216V400" stroke="#1a1f27" stroke-width="5"/>${[260, 290, 320, 350].map((y) => `<circle cx="160" cy="${y}" r="3.5" fill="#b08a3a"/>`).join('')}<path d="M110 232L150 290L190 232" fill="none" stroke-width="3"/>`,
    frente: () => '<circle cx="164" cy="145" r="11" fill="none" stroke="#b08a3a" stroke-width="4"/><path d="M175 145h12" stroke="#b08a3a" stroke-width="3"/>',
  },
  mago: {
    atras: (luz) => CAJADO(luz),
    corpo: (t) => `<path d="${t}" fill="#2e2138"/>${CAPUZ('#3a2a48')}<path d="M126 226L150 300L174 226" fill="#1c1424"/><path d="M126 226L150 300L174 226" fill="none" stroke="#b08a3a" stroke-width="2"/>`,
  },
  elementalista: {
    atras: (luz) => `${CAJADO(luz)}<path d="M60 120l16 22-12 4 18 26" stroke="#ffd36a" stroke-width="3" fill="none" filter="url(#ID-brilho)"/>`,
    corpo: (t) => `<path d="${t}" fill="#1e2c3e"/>${CAPUZ('#24364c')}<path d="M126 226L150 300L174 226" fill="#13202e"/><path d="M56 232q-16-26 2-50q2 16 12 20q8-16 4-30q20 24 6 60z" fill="#ff8a3a" filter="url(#ID-brilho)"/><path d="M60 226q-6-12 2-22q4 10 8 10q2 6-2 12z" fill="#ffe08a"/>`,
  },
  necromante: {
    atras: () => '<path d="M236 80L226 400" stroke="#2a2620" stroke-width="8"/><path d="M222 60C222 44 252 44 252 60C252 70 246 76 244 82H230C228 76 222 70 222 60Z" fill="#d8d2c2"/><circle cx="231" cy="60" r="4" fill="#7dff9a" filter="url(#ID-brilho)"/><circle cx="243" cy="60" r="4" fill="#7dff9a" filter="url(#ID-brilho)"/>',
    corpo: (t) => `<path d="${t}" fill="#16171a"/>${CAPUZ('#222428')}<g fill="none" stroke="#d8d2c2" stroke-width="3"><path d="M60 240q22-12 44 0M62 252q20-10 40 0M66 264q16-8 32 0"/></g><path d="M126 226L150 300L174 226" fill="#0d0e10"/>`,
  },
  assassino: {
    atras: () => '<path d="M70 120L230 360M230 120L70 360" stroke-width="6"/>',
    corpo: (t) => `<path d="${t}" fill="#1d1a1e"/><path d="M122 196Q150 230 178 196L184 236Q150 250 116 236Z" fill="#2a262c"/><path d="M96 270L204 380M204 270L96 380" fill="none" stroke-opacity=".3"/>`,
  },
  lamina: {
    atras: () => '<path d="M60 360L250 60" stroke="#9aa0a8" stroke-width="5"/><path d="M80 330l20 12" stroke-width="8"/>',
    corpo: (t) => `<path d="${t}" fill="#1a1216"/><path d="M122 196Q150 230 178 196L184 236Q150 250 116 236Z" fill="#2a1a20"/><path d="M90 300L214 340" stroke="#8e1b2e" stroke-width="12"/>`,
  },
  envenenador: {
    atras: () => '<path d="M70 120L230 360M230 120L70 360" stroke-width="6"/>',
    corpo: (t) => `<path d="${t}" fill="#1c2216"/><path d="M122 196Q150 230 178 196L184 236Q150 250 116 236Z" fill="#26301c"/><path d="M96 250L210 370" stroke="#2a2418" stroke-width="9"/>${[0, 1, 2].map((i) => `<rect x="${118 + i * 22}" y="${270 + i * 24}" width="9" height="16" rx="3" fill="#b8ff3d" fill-opacity=".8" filter="url(#ID-brilho)"/>`).join('')}`,
    frente: () => '<path d="M60 390q30-40 60-10q30-40 70 0q20-30 50 0" fill="#9eff3d" fill-opacity=".12" stroke="none"/>',
  },
};

// imagem de camada, quando existir: camadas/<tipo>-<sexo>-<id>
const camadaImg = (tipo, s, id) => arte(`camadas/${tipo}-${s}-${id}`);
const img = (url) => `<image href="${url}" x="0" y="0" width="300" height="400" preserveAspectRatio="xMidYMid slice"/>`;

let _bon = 0;
function boneco(classe = 'recruta', ap = null, nome = '') {
  ap = { ...AP_PADRAO, ...(ap || {}) };
  const A = (G.dados && G.dados.aparencia) || {};
  const pele = (A.peles || {})[ap.pele] || '#bd8f63';
  const olho = (A.olhos || {})[ap.olhos] || '#6b4226';
  const cab = (A.cores_cabelo || {})[ap.cor_cabelo] || '#4b301e';
  const s = ap.sexo === 'f' ? 'f' : 'm';
  const fem = s === 'f';
  const id = 'b' + (++_bon);
  const [c1, luz] = (typeof CORES !== 'undefined' && CORES[classe]) || ['#3a2a22', '#e0a060'];
  // roupa da classe, ou do "pai" mais próximo que tenha desenho
  let rc = classe;
  while (!ROUPAS[rc] && G.dados?.classes?.[rc]?.pai) rc = G.dados.classes[rc].pai;
  const R = ROUPAS[rc] || ROUPAS.recruta;
  const fix = (h) => h.replaceAll('ID-', id + '-');
  const sombra = tom(pele, -0.3);
  const [cabAtras, cabFrente] = (CABELOS[ap.cabelo] || CABELOS.curto)();
  const cabG = (h) => `<g fill="${cab}" stroke="${TINTA}" stroke-width="2" stroke-linejoin="round">${h}</g>`;

  const roupaImg = camadaImg('roupa', s, classe) || camadaImg('roupa', s, rc);
  const baseImg = arte(`camadas/base-${s}-${ap.pele}`) || arte(`camadas/base-${s}`);
  const rosto = baseImg ? img(baseImg) : `
    <path d="M${fem ? 139 : 136} 185V224Q150 232 ${fem ? 161 : 164} 224V185Z" fill="${pele}" stroke="${TINTA}" stroke-width="2"/>
    <path d="M${fem ? 139 : 136} 196q14 10 ${fem ? 22 : 28} 0" fill="none" stroke="${sombra}" stroke-width="5" stroke-opacity=".6"/>`;
  const cabeca = baseImg ? '' : `
    <ellipse cx="${fem ? 116 : 113}" cy="150" rx="6" ry="11" fill="${pele}" stroke="${TINTA}" stroke-width="2"/>
    <ellipse cx="${fem ? 184 : 187}" cy="150" rx="6" ry="11" fill="${pele}" stroke="${TINTA}" stroke-width="2"/>
    <path d="${fem ? CABECA_F : CABECA_M}" fill="${pele}" stroke="${TINTA}" stroke-width="2.4"/>
    <path d="${fem ? CABECA_F : CABECA_M}" fill="url(#${id}-hach)" clip-path="url(#${id}-meia)"/>
    <path d="M${fem ? 134 : 132} 166q6 10 0 18M${fem ? 166 : 168} 166q-6 10 0 18" fill="none" stroke="${sombra}" stroke-width="2" stroke-opacity=".6"/>
    ${[136, 164].map((x) => `<ellipse cx="${x}" cy="146" rx="${fem ? 7.5 : 7}" ry="${fem ? 4 : 3.4}" fill="#e9e1d4"/>
      <circle cx="${x}" cy="146" r="3.3" fill="${olho}"/><circle cx="${x}" cy="146" r="1.5" fill="${TINTA}"/><circle cx="${x + 1}" cy="145" r=".8" fill="#fff"/>
      <path d="M${x - 8} 145q8-${fem ? 7 : 5} 16 0" fill="none" stroke="${TINTA}" stroke-width="${fem ? 2.4 : 1.8}"/>`).join('')}
    ${fem ? '<path d="M128 133q8-6 16-2M156 131q8-4 16 2" fill="none" stroke="' + cab + '" stroke-width="2.6" stroke-linecap="round"/>'
          : '<path d="M126 135q9-6 19-2M155 133q10-4 19 2" fill="none" stroke="' + cab + '" stroke-width="4.2" stroke-linecap="round"/><path d="M126 135q9-6 19-2M155 133q10-4 19 2" fill="none" stroke="' + TINTA + '" stroke-width="1" stroke-opacity=".6"/>'}
    <path d="M150 148L146 168Q150 171 154 168" fill="none" stroke="${sombra}" stroke-width="2"/>
    ${fem ? `<path d="M141 181Q150 178 159 181Q150 188 141 181Z" fill="${tom(pele, -0.35)}" stroke="${TINTA}" stroke-width="1"/>`
          : `<path d="M140 182Q150 185 160 182" fill="none" stroke="${TINTA}" stroke-width="2"/>`}`;

  // tingir = pinta a imagem (gerada em cinza claro) com a cor de cabelo escolhida
  const camada = (tipo, valor, vetor, tingir = false) => {
    const u = camadaImg(tipo, s, valor);
    return u ? (tingir ? `<g filter="url(#${id}-tinta)">${img(u)}</g>` : img(u)) : vetor;
  };

  return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Retrato de ${esc(nome)}">
    <defs>
      <linearGradient id="${id}-fundo" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".85" stop-color="#0a080b"/></linearGradient>
      <radialGradient id="${id}-ecl"><stop offset=".56" stop-color="${luz}" stop-opacity="0"/><stop offset=".63" stop-color="${luz}" stop-opacity=".9"/><stop offset="1" stop-color="${luz}" stop-opacity="0"/></radialGradient>
      <linearGradient id="${id}-pe" x2="0" y2="1"><stop offset="0" stop-color="#0a080b" stop-opacity="0"/><stop offset="1" stop-color="#0a080b"/></linearGradient>
      <pattern id="${id}-hach" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V5" stroke="${TINTA}" stroke-width="1.1" stroke-opacity=".35"/></pattern>
      <clipPath id="${id}-meia"><rect x="158" y="0" width="142" height="400"/></clipPath>
      <filter id="${id}-tinta" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0" result="g"/><feFlood flood-color="${cab}" result="c"/>
        <feComposite in="c" in2="g" operator="arithmetic" k1="1.7" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in"/></filter>
      <filter id="${id}-brilho"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="300" height="400" fill="url(#${id}-fundo)"/>
    <circle cx="150" cy="118" r="96" fill="url(#${id}-ecl)" class="eclipse"/>
    <path d="M0 300l40-40 26 18 30-48 22 30 30-36 32 40 30-30 34 34 26-20 30 28v94H0z" fill="#140e13"/>
    <g fill="#141015" stroke="${TINTA}" stroke-width="2" stroke-linejoin="round">${fix(R.atras ? R.atras(luz) : '')}</g>
    ${cabAtras || camadaImg('cabelo-atras', s, ap.cabelo) ? camada('cabelo-atras', ap.cabelo, cabG(cabAtras), true) : ''}
    ${rosto}
    ${roupaImg ? img(roupaImg) : `<g stroke="${TINTA}" stroke-width="2" stroke-linejoin="round">${fix(R.corpo(tronco(fem ? 0.86 : 1)))}</g>
      <path d="${tronco(fem ? 0.86 : 1)}" fill="url(#${id}-hach)" clip-path="url(#${id}-meia)"/>`}
    ${cabeca}
    ${camada('cicatriz', ap.cicatriz, cicatrizSVG(ap.cicatriz, pele))}
    ${fem ? '' : camada('barba', ap.barba, `<g fill="${cab}" stroke="${TINTA}" stroke-width="1.6" stroke-linejoin="round">${BARBAS[ap.barba] || ''}</g>`, true)}
    ${camada('cabelo', ap.cabelo, cabG(cabFrente), true)}
    <g stroke-linecap="round">${fix(R.frente ? R.frente(luz) : '')}</g>
    <rect y="330" width="300" height="70" fill="url(#${id}-pe)"/>
  </svg>`;
}

// ---------- retrato do jogador (galeria estilo Tanoth) ----------
// vis = { retrato, nivel, estagio? }. Procura a imagem do estágio liberado e cai para estágios menores,
// depois para o recruta e, por fim, para o desenho em vetor parecido com a pessoa.
function linhaDaClasse(classe) {
  const C = G.dados?.classes || {};
  let c = classe;
  while (C[c] && C[c].pai && C[c].pai !== 'recruta') c = C[c].pai;
  return C[c] && C[c].pai === 'recruta' ? c : 'recruta';
}
function estagioDoNivel(nivel) {
  return (G.dados?.estagios_retrato || []).filter((n) => nivel >= n).length;
}
function retratoJogador(classe, vis, nome = '') {
  const R = G.dados?.retratos || {};
  const id = vis && R[vis.retrato] ? vis.retrato : Object.keys(R)[0];
  const linha = linhaDaClasse(classe);
  const est = linha === 'recruta' ? 0 : Math.max(1, vis?.estagio ?? estagioDoNivel(vis?.nivel || 1));
  for (let e = est; e >= 1; e--) {
    const u = arte(`retratos/${id}-${linha}-${e}`);
    if (u) return `<img src="${u}" alt="${esc(nome)}" style="width:100%;height:100%;object-fit:cover;display:block">`;
  }
  const u = arte(`retratos/${id}-recruta`);
  if (u && linha === 'recruta') return `<img src="${u}" alt="${esc(nome)}" style="width:100%;height:100%;object-fit:cover;display:block">`;
  return boneco(classe, R[id]?.ap, nome);
}
