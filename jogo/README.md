# Juramento de Cinzas — protótipo

Jogo de navegador dark fantasy, no estilo "idle RPG" (missões com tempo, trabalho por horas, treino com ouro), com dois modos de PvP e loja premium.

## Como rodar (Linux)

```bash
cd jogo
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn servidor.app:app --host 0.0.0.0 --port 8000
```

Abra `http://localhost:8000`. Para testar a Arena PvP de verdade, abra uma segunda janela anônima e crie outra conta.

- **Modo teste de tempo**: por padrão `JC_ESCALA=60` (1 minuto de jogo = 1 segundo). Para tempo real: `JC_ESCALA=1 uvicorn ...`
- **Banco**: SQLite em `jogo/jogo.db` (mude com `JC_DB=/caminho/arquivo.db`).
- **Testes**: `pip install -r requirements-dev.txt && python -m pytest testes`

## Arquitetura

| Parte | Tecnologia | Por quê |
|---|---|---|
| Servidor | Python 3 + FastAPI + Uvicorn | Rápido de escrever, assíncrono (WebSocket nativo), roda em qualquer Linux |
| Banco | SQLite (protótipo) → PostgreSQL (produção) | Zero configuração agora; mesma interface depois |
| Tempo real | WebSocket (`/ws/arena`) | Arena ao vivo com dois jogadores conectados |
| Cliente | HTML + CSS + JS puro, sem build | Leve, abre em qualquer navegador, celular incluso |

**O servidor é a autoridade.** O navegador só pede ações (`POST /api/acao/{nome}`); toda regra, sorteio, combate e recompensa roda em Python. Num jogo com loja paga isso é obrigatório — se o combate rodasse no JS, qualquer um editaria o próprio ouro pelo console.

```
jogo/
  servidor/
    dados.py    conteúdo: classes, inimigos, itens, história, loja
    regras.py   regras: progressão, itens, combate automático, missões, duelos, premium
    arena.py    PvP ao vivo: fila, salas, motor por zonas, bot
    db.py       SQLite: contas (senha com PBKDF2), sessões, estado do jogador
    app.py      rotas HTTP + WebSocket + arquivos do site
  web/          index.html, css/, js/ (ui, telas, arena, main)
  testes/       testes das regras
```

## História

Uma saga lenta, como uma guerra medieval de verdade: os demônios só aparecem depois do nível 100.

- **Prólogo**: Valmora é queimada por saqueadores. O sobrevivente entra para a **Companhia do Corvo Cinzento**, de Lothar Vane.
- **Ato I — Sangue e Ferro** (nv 1–25): chefes de bando, um castelão sitiado, cavaleiros de barões e o senhor da guerra Ulfrik.
- **Ato II — A Coroa Dividida** (nv 30–60): torneio em Aurélia, a ponte de Hart, o cerco de Corvo-Alto e a Ordem do Lírio Negro.
- **Ato III — Cinzas do Trono** (nv 70–90): intriga na corte, o Inquisidor Malec e a traição de Vorn.
- **O Eclipse** (nv 100): a quest "A Noite Sem Aurora". O céu se fecha, a companhia é sacrificada e o jogador ganha a **Marca do Juramento**. Isso libera a Fúria da Marca e as **Terras Veladas**, onde os inimigos são demônios.
- **Ato IV** (nv 110+): a caça aos Velados começa. O primeiro alvo é o Bispo Serafim, na Catedral Afundada.

Até o Eclipse, todos os inimigos são humanos e feras. O clima lembra Berserk (mercenário, guerra, religião corrompida), mas o mundo, os nomes e os personagens são próprios.

## Sistemas

**Classes (evolução)**: todo mundo começa como **Recruta**. No nível 10 escolhe a classe e no nível 30 a especialização. Cada passo dá atributos, libera uma ação no roteiro e soma passivas.

| Nível 10 | Nível 30 | Ação liberada |
|---|---|---|
| Guerreiro | Bárbaro (Fúria mais forte) · Paladino (Cura, tanque) | Fúria |
| Arqueiro | Patrulheiro (esquiva, Cura) · Atirador de Elite (Disparo e crítico) | Disparo |
| Mago | Elementalista (dano mágico) · Necromante (dreno de vida, Cura) | Bola de Fogo |
| Assassino | Lâmina Sombria (crítico ×2) · Envenenador (veneno por 3 rounds) | Golpe Furtivo |

Depois do Eclipse, todas as classes ganham a **Fúria da Marca**. Saves antigos são migrados: Mercenário vira Guerreiro, Caçador vira Arqueiro e Herege vira Mago (ou Recruta, abaixo do nível 10). A história recomeça no capítulo 1.

**Retratos (estilo Tanoth)**: o jogador escolhe uma pessoa numa galeria. Cada pessoa tem um retrato de recruta e 3 estágios por classe, que liberam nos níveis 10, 30 e 60 (configurável em `ESTAGIOS_RETRATO`, para crescer junto com o jogo). A evolução é realista: de novato a capitão. Alguns retratos são grátis; outros são exclusivos e comprados com Lágrimas (dinheiro real). Imagens: `web/img/retratos/<pessoa>-recruta.png` e `<pessoa>-<classe>-<estágio>.png`; quando falta uma, o jogo usa o estágio anterior e, por fim, um desenho em vetor parecido com a pessoa (`web/js/boneco.js`). Inimigos podem ter variações `<nome>-2.png` e `<nome>-3.png`, sorteadas por missão.

**Arte**: veja `docs/PROMPTS_GEMINI.md` (gerado por `docs/gerar_prompts.py`). Basta colocar as imagens em `web/img/<pasta>/<nome>.png` e reiniciar o servidor. O que não tiver imagem continua com o desenho SVG.

**Missões** (como no Tanoth): 3 contratos por vez, cada um com duração, custo de fôlego, ouro, XP e chance de item. Ao terminar o tempo, você enfrenta o inimigo. O fôlego recupera com o tempo.

**Capítulos**: chefes da história, liberados por nível; sempre deixam cair item Raro ou melhor.

**Trabalho**: 1 a 8 horas fora, ouro garantido. Bloqueia missões.

**Treino**: ouro compra atributos, e cada ponto custa mais que o anterior. É o principal destino do ouro.

**Itens**: 7 espaços (arma, elmo, armadura, luvas, botas, amuleto, anel), 5 raridades. Os **Amaldiçoados** são muito fortes, mas tiram pontos de algum atributo.

### Roteiro de combate (o "Tanoth melhorado")
Toda luta automática segue um roteiro que o jogador monta: uma ação para cada um dos rounds 1 a 6, uma ação padrão para depois disso e **uma regra de emergência** ("se a vida cair abaixo de X%, usar Y", uma vez por luta).

| Ação | Efeito |
|---|---|
| Ataque | Dano normal |
| Golpe Pesado | 170%, quebra a Defesa, mas a Esquiva anula |
| Defesa Absoluta | Quase anula Ataque e Fúria e revida 50%; o Pesado passa |
| Esquiva | Anula o Pesado e contra-ataca; 50% contra Ataque; não serve contra Magia |
| Fogo Negro | Magia: ignora armadura e esquiva; não pode repetir em seguida |
| Sangue Ritual | Cura; no máximo 2 por luta |
| Fúria da Marca | 230%, 1 vez por luta, a partir do round 3; você recebe +25% de dano nesse round |

Funciona como pedra-papel-tesoura com números: ler o roteiro do outro e montar a resposta é a parte estratégica.

### PvP offline — Duelos de Sangue
Você escolhe um oponente e o seu roteiro luta contra o dele. Vencer rouba ouro e dá honra. **Espionar o roteiro** do oponente custa 1 Lágrima, o que gera decisão e uma pequena receita. Enquanto você está offline, outros jogadores podem te **emboscar**: o seu roteiro te defende, e o resultado aparece na Crônica.

### PvP online — Arena ao Vivo
Os dois jogadores ficam conectados por WebSocket. A cada round (15 s), os dois escolhem **ao mesmo tempo**:
- onde **atacar**: cabeça (+35%, acerta menos), tronco ou pernas (−20%, deixa o alvo lento);
- onde **defender**: se o golpe vier na zona defendida, ele é bloqueado e quem bloqueou revida com +30% no round seguinte;
- se usa um **item**: Poção, Fumaça ou Óleo, até 3 por luta, gastos do inventário de verdade.

Se ninguém entrar na fila em 8 s, entra um bot, marcado como bot. Ele lê os padrões do jogador e defende a zona mais atacada.

## Monetização (Mercado Negro)

Moeda premium: **Lágrimas de Sangue**. Pacotes de R$ 4,90 a R$ 49,90. **No protótipo nada é cobrado**: o botão credita as Lágrimas direto, para teste.

Onde se gasta: acelerar missão ou trabalho, recarregar fôlego, trocar contratos, Baú do Sacrifício (item Raro ou melhor), **Pacto Sombrio** (assinatura de 30 dias: +25% de ouro e XP e espera de duelo pela metade), mochila maior, zerar a espera do duelo, renovar o ferreiro e espionar roteiros.

Princípio: **vender tempo e conveniência, não vitória garantida.** Quem paga avança mais rápido, mas quem não paga continua competitivo no PvP, e isso segura a base de jogadores.

Para a versão real:
- usar um provedor de pagamento com Pix e cartão (Mercado Pago, Stripe ou Pagar.me) e só creditar após o webhook de confirmação;
- atenção ao Baú: loot box com dinheiro real está em discussão regulatória no Brasil e em outros países. Mostrar as probabilidades de cada raridade e deixar o item comprável também por ouro reduz esse risco.

## Próximos passos sugeridos

1. Arte: gerar as imagens com os prompts de `docs/PROMPTS_GEMINI.md`.
2. Duelos contra **personagens reais** salvos no banco, em vez de oponentes gerados.
3. Guildas e guerra de guildas (no estilo Tanoth).
4. Ato II e mais regiões, eventos sazonais e conquistas.
5. Produção: PostgreSQL, Redis para fila e salas da arena (vários processos), HTTPS via Nginx, gateway de pagamento, painel de administração e anti-trapaça por limite de requisições.
6. Balanceamento com dados reais. O primeiro ajuste foi feito por simulação: missões com 80–99% de vitória, chefes com 40–90% e classes equilibradas no PvP. Ainda há variação por item.
