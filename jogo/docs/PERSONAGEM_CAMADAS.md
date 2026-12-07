# Personagem do jogador em camadas: guia para o Gemini

O jogador monta o personagem por partes: **corpo, pele, cabelo, cor do cabelo, barba, cicatriz e olhos**. A roupa e a arma vêm da classe.
Hoje cada parte é um desenho em vetor. Este guia explica como trocar as partes por pinturas do Gemini, uma de cada vez.

## Como funciona

1. O Gemini pinta um **molde**: personagem careca, sem barba, de frente, com **fundo magenta chapado**.
2. Cada peça é uma **edição do molde**: "adicione só o cabelo", "troque só a roupa".
3. O script `ferramentas/recortar_camadas.py` compara cada edição com o molde e recorta **só o que mudou**, gerando uma camada transparente.
4. O jogo empilha as camadas. Peça que ainda não tem imagem continua em vetor.

Por que magenta? Porque não aparece em arte dark fantasy. Assim o script separa o personagem do fundo sem confundir com armaduras escuras.

## Passo a passo

1. Gere as imagens com os prompts abaixo.
2. Salve em `jogo/arte_bruta/personagem/` com o **nome exato** indicado. O Gemini não dá nome ao arquivo, então renomeie ao salvar. Ele escreve o nome acima de cada imagem.
3. Rode na pasta `jogo/`:
   ```
   pip install -r ferramentas/requirements.txt
   python ferramentas/recortar_camadas.py
   ```
4. Confira as prévias em `jogo/arte_bruta/previa/`. À esquerda vem a camada sobre o molde, à direita sobre um xadrez. Se o script disser **AVISO**, gere aquela imagem de novo.
5. As camadas prontas vão para `jogo/web/img/camadas/`. Reinicie o servidor e dê Ctrl+F5.

## Regras que valem para toda imagem

- **Sempre anexe o molde** (`base-m.png` ou `base-f.png`) ao pedir uma peça. Se não anexar, o Gemini edita a última imagem e as peças se misturam.
- Uma peça por imagem.
- Cabelo e barba em **cinza claro neutro**. O jogo pinta na cor que o jogador escolher (preto, ruivo, loiro…), então um desenho serve para todas as cores.
- Se o Gemini mexer no rosto, no enquadramento ou no fundo, gere de novo. O script avisa quando isso acontece.

## Limites atuais

- Com o molde pintado, **pele e cor dos olhos** passam a ser as do molde. Para ter outros tons de pele, gere moldes extras: `base-m-clara.png`, `base-m-escura.png` (nomes da pele: clara, rosada, oliva, morena, escura, cinzenta). O jogo escolhe o molde da pele do jogador e, se não houver, usa o `base-m`.
- Cabelo longo fica **na frente** da roupa (sobre os ombros). É o esperado com esse método.

---

## Mensagem 1: regras + molde masculino (conversa nova no Gemini)

```
We are going to build a MODULAR character for a 2D dark-fantasy browser RPG, using image EDITS of one single base image. Rules for this whole conversation:

1. Before every image, write its file name in bold on its own line (I will give you the name each time).
2. Every image is portrait 3:4 (vertical) with exactly the same framing.
3. When I ask for an edit, EDIT the base image I attach and change ONLY what I ask. Face, head position, head size, pose, lighting, colors, clothes and background must stay exactly the same. Do not zoom, crop, move, re-pose, re-light or redraw the rest of the image.
4. The background is ALWAYS a flat, solid, pure magenta color (#FF00FF) filling the whole background. No gradient, no texture, no shadow on the background, no glow, no smoke, no particles. The magenta must not reflect or tint the character.
5. Any hair, beard or eyebrows you ADD in edits must be a neutral light ash-grey color (it will be recolored by the game).
6. No text inside the image, no frame, no watermark.

Art style: dark medieval fantasy 2D illustration; painterly digital art with bold black ink outlines and cross-hatching like a gritty seinen manga, combined with sturdy, slightly exaggerated high-fantasy game proportions; muted palette of ash grey, rust and dried-blood red; even, soft, frontal lighting so the face reads clearly. Hand-painted 2D, not 3D, not photorealistic, not chibi.

Now create the BASE image. File name: **base-m.png**
Subject: a man in his early 30s, completely bald smooth head, clean-shaven, no scars, no tattoos, dark eyebrows, brown eyes, olive skin, neutral calm expression, looking straight at the viewer. Perfectly front-facing and symmetrical, head and shoulders down to mid-chest. Head centered horizontally; top of the head at about 12% from the top of the image, eyes at about 30%, chin at about 45%. Wearing only a plain dark grey sleeveless linen undershirt. No weapon, no accessories. Arms relaxed, not visible below the elbows. Solid magenta (#FF00FF) background.
```

Gere até gostar. **Esse molde define todas as outras peças.**

## Peças (anexe o `base-m.png` em cada uma)

Modelo de mensagem. Troque só o nome e a descrição:

```
Edit the attached BASE image. File name: **NOME**
Change ONLY this: DESCRIÇÃO. Keep everything else exactly identical: same face, head position and size, lighting, clothes and the solid magenta background.
```

### Teste piloto (comece por estes 5)

| Nome do arquivo | Descrição (cole no lugar de DESCRIÇÃO) |
|---|---|
| `cabelo-m-curto.png` | add short messy hair, light ash-grey color |
| `cabelo-m-longo.png` | add long straight hair falling over the shoulders and chest, parted in the middle, light ash-grey color |
| `barba-m-cheia.png` | add a thick full beard with mustache reaching the upper chest, light ash-grey color; keep the head bald |
| `cicatriz-m-olho.png` | add an old vertical scar crossing the left eyebrow and cheek; do not change the eye |
| `roupa-m-guerreiro.png` | replace ONLY the undershirt with dented steel plate armor over chainmail, big rounded pauldrons, a torn grey cloak with a small crow emblem; the armor must not cover the neck or head |

Rode o script e confira as prévias. Se ficarem boas, siga com o resto.

### Cabelos (`cabelo-<m ou f>-<id>.png`)

| id | Descrição |
|---|---|
| curto | short messy hair |
| longo | long straight hair falling over the shoulders and chest, parted in the middle |
| preso | hair slicked back and tied in a ponytail, the tail falling over the right shoulder |
| coque | hair pulled up into a tight bun on top of the head |
| tranca | hair pulled back with one long thick braid falling over the right shoulder |
| moicano | head shaved on the sides with a tall mohawk strip on top |
| selvagem | wild, thick, spiky long hair, untamed |

Sempre termine com: *", light ash-grey color"*. Careca não precisa de imagem.

### Barbas (só masculino, `barba-m-<id>.png`)

| id | Descrição |
|---|---|
| rala | short stubble beard and thin mustache |
| bigode | big thick mustache only, no beard |
| cheia | thick full beard with mustache reaching the upper chest |
| trancada | long full beard ending in a braid tied with a small iron ring |

Termine com: *", light ash-grey color; keep the head bald"*.

### Cicatrizes (`cicatriz-<m ou f>-<id>.png`)

| id | Descrição |
|---|---|
| olho | an old vertical scar crossing the left eyebrow and cheek; do not change the eye |
| bochecha | an old diagonal scar across the right cheek |
| testa | an old horizontal scar across the forehead |
| boca | an old scar crossing the lips and chin |

### Roupas por classe (`roupa-<m ou f>-<classe>.png`)

Sempre: *"replace ONLY the undershirt with … ; the outfit must not cover the neck or head; you may add the weapon behind the shoulders"*.
Se faltar a roupa de uma especialização, o jogo usa a da classe-mãe. Por exemplo, sem `roupa-m-barbaro`, ele usa `roupa-m-guerreiro`.

| classe | Roupa e arma |
|---|---|
| recruta | a patched quilted gambeson with a rope belt, a simple spear behind the shoulder |
| guerreiro | dented steel plate over chainmail, big rounded pauldrons, torn grey cloak with a small crow emblem, a greatsword behind the shoulder |
| barbaro | heavy fur mantle over leather with bone trophies, leather straps across the chest, a double-bitted war axe behind the shoulder |
| paladino | engraved plate armor with a white tabard bearing a faded sun sigil, a faint golden halo behind the head, a flanged mace |
| arqueiro | leather brigandine with a hood lowered on the back, a quiver strap across the chest, a longbow behind |
| patrulheiro | layered furs with a wolf pelt on the shoulders and a green-grey cloak, a longbow behind |
| atirador | a long dark blue-grey coat with brass buttons, a heavy crossbow behind the shoulder |
| mago | dark purple robes with a gold-trimmed V collar and a lowered hood, an ash-wood staff with a glowing ember behind |
| elementalista | dark blue robes with frost crystals on the shoulders, a small flame floating beside the left shoulder, a staff behind |
| necromante | black tattered robes with a bone rib-cage pauldron, a staff topped with a skull with green glowing eyes behind |
| assassino | dark fitted leather with a high cloth collar, two crossed daggers behind the back |
| lamina | black lacquered light armor with a blood-red sash, a long thin sword behind the back |
| envenenador | dark green-black leather with a bandolier of small glowing green poison vials, two crossed daggers behind |

### Versão feminina

Repita tudo com um **molde feminino** (`base-f.png`) e o sexo `f` nos nomes (ex.: `cabelo-f-longo.png`, `roupa-f-guerreiro.png`). Barbas não têm versão feminina.

Molde feminino (mesma conversa ou outra, com as mesmas regras da Mensagem 1):

```
Create the BASE image. File name: **base-f.png**
Subject: a woman in her late 20s, completely bald smooth head (it is a base for adding hairstyles), no scars, no tattoos, dark eyebrows, brown eyes, olive skin, neutral calm expression, looking straight at the viewer. Perfectly front-facing and symmetrical, head and shoulders down to mid-chest. Head centered horizontally; top of the head at about 12% from the top, eyes at about 30%, chin at about 45%. Wearing only a plain dark grey sleeveless linen top. No weapon, no accessories. Solid magenta (#FF00FF) background.
```
