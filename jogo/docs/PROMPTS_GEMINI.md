# Prompts de arte para o Gemini

Guia para gerar as imagens do **Juramento de Cinzas** e encaixá-las no jogo sem mexer em código.
Este arquivo é gerado por `docs/gerar_prompts.py`. Para mudar um prompt, edite o script e rode `python docs/gerar_prompts.py` na pasta `jogo/`.

## Como funciona no jogo

- Toda imagem vai para `jogo/web/img/<pasta>/<nome>.png`. Também aceita `.webp` e `.jpg`.
- O servidor procura as imagens quando inicia. **Reinicie o servidor** (rode o `iniciar.bat` de novo) e dê Ctrl+F5.
- Imagem que ainda não existe continua aparecendo como o desenho SVG. Dá para ir trocando aos poucos.
- O **nome do arquivo tem que ser exatamente o da lista**: minúsculo, sem acento, com hífen.

## Especificações

| Tipo | Pasta | Proporção | Tamanho sugerido |
|---|---|---|---|
| Personagem do jogador | `retratos/` | 3:4 vertical | 768×1024 |
| Inimigo comum | `inimigos/` | 3:4 vertical | 768×1024 |
| Chefe de capítulo | `chefes/` | 3:4 vertical | 768×1024 |
| Cenário / banner | `cenas/` | 16:9 | 1920×1080 |
| Item (ícone) | `itens/` | 1:1 | 512×512 |

- Os ícones de item vêm em fundo preto chapado, o que já combina com o jogo. Se quiser fundo transparente, passe num removedor de fundo.
- Converta para `.webp` (qualidade 80–85). Cada imagem deve ficar abaixo de ~300 KB.
- Os prompts estão em inglês de propósito: geradores de imagem obedecem melhor em inglês.

## Bloco de estilo mestre

Este bloco já vem dentro de todos os prompts. Use-o também se quiser criar algo novo:

```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.
```

---

## 1. Personagem do jogador (`img/retratos/`)

### Como funciona a personalização

O jogador escolhe três coisas: **sexo** (M/F), **rosto e cabelo** (3 opções por sexo) e **estilo** (A/B: troca a roupa e a arma dentro da classe).
Sexo e rosto ficam iguais em todas as classes: é a mesma pessoa evoluindo de Recruta até a especialização. O estilo é grátis de trocar. Trocar sexo ou rosto custa 8 Lágrimas.

Nome do arquivo: **`<classe>-<sexo><rosto><estilo>.png`**. Exemplo: `guerreiro-f2b.png` é um Guerreiro, feminino, rosto 2, estilo B.

**Não precisa fazer tudo de uma vez.** Quando falta uma combinação, o jogo usa a mais próxima nesta ordem:
`guerreiro-f2b` → `guerreiro-f2a` → `guerreiro-f1a` → `guerreiro` → desenho SVG.

Ordem sugerida, da mais importante para a menos importante:
1. `<classe>-m1a` e `<classe>-f1a` para as 13 classes (26 imagens). Com isso, todo mundo já tem arte.
2. Rostos 2 e 3 no estilo A (52 imagens).
3. Estilo B de tudo (78 imagens). Esta é a parte mais fácil, porque é só **editar** a imagem do estilo A.

### Como manter a mesma pessoa em todas as classes

1. **Crie as 6 pessoas como Recruta primeiro** (`recruta-m1a` … `recruta-f3a`, prompts abaixo). Repita até gostar de cada rosto.
2. Para cada classe, **anexe o recruta daquela pessoa** e use o prompt da classe. Ele já começa com *"Use the attached image as the character reference…"*.
3. Para o estilo B, **anexe a imagem do estilo A** e use o prompt de edição, que pede para trocar só a roupa e a arma.
4. Se o rosto mudar demais, diga: *"keep exactly the same face, hairstyle and skin tone as the reference"*.

### As 6 pessoas

| Código | Descrição | No desenho reserva |
|---|---|---|
| m1 | a man in his late 20s, short messy dark hair, stubble, a scar across the left eyebrow, olive skin, tired determined eyes | sem detalhe |
| m2 | a broad man in his 30s, long dark-red hair tied back, thick braided beard, fair freckled skin, broken nose | barba |
| m3 | a lean man in his 20s, head shaved on the sides with a short topknot, clean-shaven, dark brown skin, burn scar on the neck | coque no alto |
| f1 | a woman in her late 20s, long straight black hair falling past the shoulders, a thin scar on the cheek, pale skin, cold grey eyes | cabelo longo |
| f2 | a woman in her 30s, auburn hair pulled into a tight high bun with loose strands, freckles, sun-tanned skin, a split lip scar | coque |
| f3 | a young woman, silver-white hair with shaved sides and one long braid over the shoulder, dark brown skin, piercing amber eyes | trança |

### 1a. Recrutas (as 6 pessoas-base, sem imagem de referência)

**`retratos/recruta-m1a.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Subject: a man in his late 20s, short messy dark hair, stubble, a scar across the left eyebrow, olive skin, tired determined eyes, as a ragged mercenary recruit and survivor of a burned village, wearing a patched quilted gambeson, a rusty short sword, bandaged hands, ash smeared on the face.
```
**`retratos/recruta-m2a.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Subject: a broad man in his 30s, long dark-red hair tied back, thick braided beard, fair freckled skin, broken nose, as a ragged mercenary recruit and survivor of a burned village, wearing a patched quilted gambeson, a rusty short sword, bandaged hands, ash smeared on the face.
```
**`retratos/recruta-m3a.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Subject: a lean man in his 20s, head shaved on the sides with a short topknot, clean-shaven, dark brown skin, burn scar on the neck, as a ragged mercenary recruit and survivor of a burned village, wearing a patched quilted gambeson, a rusty short sword, bandaged hands, ash smeared on the face.
```
**`retratos/recruta-f1a.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Subject: a woman in her late 20s, long straight black hair falling past the shoulders, a thin scar on the cheek, pale skin, cold grey eyes, as a ragged mercenary recruit and survivor of a burned village, wearing a patched quilted gambeson, a rusty short sword, bandaged hands, ash smeared on the face.
```
**`retratos/recruta-f2a.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Subject: a woman in her 30s, auburn hair pulled into a tight high bun with loose strands, freckles, sun-tanned skin, a split lip scar, as a ragged mercenary recruit and survivor of a burned village, wearing a patched quilted gambeson, a rusty short sword, bandaged hands, ash smeared on the face.
```
**`retratos/recruta-f3a.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Subject: a young woman, silver-white hair with shaved sides and one long braid over the shoulder, dark brown skin, piercing amber eyes, as a ragged mercenary recruit and survivor of a burned village, wearing a patched quilted gambeson, a rusty short sword, bandaged hands, ash smeared on the face.
```

### 1b. Classes, estilo A (anexe o recruta da mesma pessoa)

Troque `<PESSOA>` pelo código (m1…f3) no nome do arquivo. O prompt é o mesmo para as 6 pessoas, porque o rosto vem da imagem anexada.

#### Guerreiro (nível 10)

**`retratos/guerreiro-<PESSOA>a.png`**
```
Use the attached image as the character reference: keep exactly the same person (face, hairstyle, skin tone, scars), now evolved into a Guerreiro.

Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Outfit and weapon: dented plate over chainmail, a huge two-handed greatsword resting on the shoulder, torn grey cloak with a crow emblem.
```
#### Bárbaro (nível 30)

**`retratos/barbaro-<PESSOA>a.png`**
```
Use the attached image as the character reference: keep exactly the same person (face, hairstyle, skin tone, scars), now evolved into a Bárbaro.

Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Outfit and weapon: a heavy fur mantle over leather, bare scarred arms, horned iron helm, an enormous double-bitted war axe, red war paint, blood spatter.
```
#### Paladino (nível 30)

**`retratos/paladino-<PESSOA>a.png`**
```
Use the attached image as the character reference: keep exactly the same person (face, hairstyle, skin tone, scars), now evolved into a Paladino.

Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Outfit and weapon: heavy engraved plate armor, tower shield with a faded sun sigil, flanged mace, a pale golden halo of light behind the head.
```
#### Arqueiro (nível 10)

**`retratos/arqueiro-<PESSOA>a.png`**
```
Use the attached image as the character reference: keep exactly the same person (face, hairstyle, skin tone, scars), now evolved into a Arqueiro.

Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Outfit and weapon: leather brigandine and a hood, a tall longbow, quiver of black-fletched arrows on the back.
```
#### Patrulheiro (nível 30)

**`retratos/patrulheiro-<PESSOA>a.png`**
```
Use the attached image as the character reference: keep exactly the same person (face, hairstyle, skin tone, scars), now evolved into a Patrulheiro.

Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Outfit and weapon: layered furs and a green-grey cloak, a longbow, a hatchet on the belt, a wolf pelt over the shoulders.
```
#### Atirador de Elite (nível 30)

**`retratos/atirador-<PESSOA>a.png`**
```
Use the attached image as the character reference: keep exactly the same person (face, hairstyle, skin tone, scars), now evolved into a Atirador de Elite.

Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Outfit and weapon: a heavy siege crossbow with a crank, a steel-reinforced leather coat, a brass lens over one eye.
```
#### Mago (nível 10)

**`retratos/mago-<PESSOA>a.png`**
```
Use the attached image as the character reference: keep exactly the same person (face, hairstyle, skin tone, scars), now evolved into a Mago.

Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Outfit and weapon: stained dark robes over a leather vest, an ash-wood staff with a small ember at the tip, a forbidden tome chained to the belt.
```
#### Elementalista (nível 30)

**`retratos/elementalista-<PESSOA>a.png`**
```
Use the attached image as the character reference: keep exactly the same person (face, hairstyle, skin tone, scars), now evolved into a Elementalista.

Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Outfit and weapon: robes scorched at the edges, one hand wreathed in fire and the other crackling with blue lightning, floating embers.
```
#### Necromante (nível 30)

**`retratos/necromante-<PESSOA>a.png`**
```
Use the attached image as the character reference: keep exactly the same person (face, hairstyle, skin tone, scars), now evolved into a Necromante.

Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Outfit and weapon: black and bone-white tattered robes, a staff topped with a human skull, faint green soul-light, a rib-cage pauldron.
```
#### Assassino (nível 10)

**`retratos/assassino-<PESSOA>a.png`**
```
Use the attached image as the character reference: keep exactly the same person (face, hairstyle, skin tone, scars), now evolved into a Assassino.

Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Outfit and weapon: dark leather and wrapped cloth, twin curved daggers, lower face covered by a mask.
```
#### Lâmina Sombria (nível 30)

**`retratos/lamina-<PESSOA>a.png`**
```
Use the attached image as the character reference: keep exactly the same person (face, hairstyle, skin tone, scars), now evolved into a Lâmina Sombria.

Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Outfit and weapon: sleek black armor plates over leather, a long thin sword and a parrying dagger, a tattered scarf flowing, shadow trailing the blades.
```
#### Envenenador (nível 30)

**`retratos/envenenador-<PESSOA>a.png`**
```
Use the attached image as the character reference: keep exactly the same person (face, hairstyle, skin tone, scars), now evolved into a Envenenador.

Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor).
Outfit and weapon: a dark green-black hood, a plague-doctor style half-mask, vials of glowing green poison on a bandolier, a dripping dagger.
```

### 1c. Estilo B (anexe a imagem do estilo A da mesma classe e pessoa)

**`retratos/recruta-<PESSOA>b.png`** (Recruta)
```
Edit the attached image. Keep the same person, face, hairstyle, pose, framing, lighting and art style. Change ONLY the outfit and the weapon to: a worn leather jerkin with the hood down, a simple spear and a small round wooden shield. No text.
```
**`retratos/guerreiro-<PESSOA>b.png`** (Guerreiro)
```
Edit the attached image. Keep the same person, face, hairstyle, pose, framing, lighting and art style. Change ONLY the outfit and the weapon to: scale mail and a grey crow-emblem tabard, a longsword and a battered kite shield. No text.
```
**`retratos/barbaro-<PESSOA>b.png`** (Bárbaro)
```
Edit the attached image. Keep the same person, face, hairstyle, pose, framing, lighting and art style. Change ONLY the outfit and the weapon to: dark leather harness wrapped in chains, bone trophies, two notched hand axes, wild hair, feral rage. No text.
```
**`retratos/paladino-<PESSOA>b.png`** (Paladino)
```
Edit the attached image. Keep the same person, face, hairstyle, pose, framing, lighting and art style. Change ONLY the outfit and the weapon to: a white tabard over plate, a long two-handed sword held point-down, prayer beads around the gauntlet, faint golden light. No text.
```
**`retratos/arqueiro-<PESSOA>b.png`** (Arqueiro)
```
Edit the attached image. Keep the same person, face, hairstyle, pose, framing, lighting and art style. Change ONLY the outfit and the weapon to: a quilted jacket and scarf, a recurve bow, a hip quiver, an arrow held between the fingers. No text.
```
**`retratos/patrulheiro-<PESSOA>b.png`** (Patrulheiro)
```
Edit the attached image. Keep the same person, face, hairstyle, pose, framing, lighting and art style. Change ONLY the outfit and the weapon to: a hooded moss-colored cloak, a short bow and a long hunting knife, antler trinkets, a hawk perched on the shoulder. No text.
```
**`retratos/atirador-<PESSOA>b.png`** (Atirador de Elite)
```
Edit the attached image. Keep the same person, face, hairstyle, pose, framing, lighting and art style. Change ONLY the outfit and the weapon to: a long dark coat and a wide-brimmed hat, two hand crossbows, a bandolier of bolts. No text.
```
**`retratos/mago-<PESSOA>b.png`** (Mago)
```
Edit the attached image. Keep the same person, face, hairstyle, pose, framing, lighting and art style. Change ONLY the outfit and the weapon to: a hooded traveling cloak, a flame floating above the open palm, burned grimoire pages floating around. No text.
```
**`retratos/elementalista-<PESSOA>b.png`** (Elementalista)
```
Edit the attached image. Keep the same person, face, hairstyle, pose, framing, lighting and art style. Change ONLY the outfit and the weapon to: layered robes with frost crystals on the shoulders, an ice-crusted staff, cold blue mist and swirling snow. No text.
```
**`retratos/necromante-<PESSOA>b.png`** (Necromante)
```
Edit the attached image. Keep the same person, face, hairstyle, pose, framing, lighting and art style. Change ONLY the outfit and the weapon to: grey burial-shroud robes, a long scythe, small spectral skulls orbiting, rusted chains. No text.
```
**`retratos/assassino-<PESSOA>b.png`** (Assassino)
```
Edit the attached image. Keep the same person, face, hairstyle, pose, framing, lighting and art style. Change ONLY the outfit and the weapon to: a hooded black cloak, a single long knife held in reverse grip, throwing knives on a bandolier. No text.
```
**`retratos/lamina-<PESSOA>b.png`** (Lâmina Sombria)
```
Edit the attached image. Keep the same person, face, hairstyle, pose, framing, lighting and art style. Change ONLY the outfit and the weapon to: dark-red lacquered light armor, a curved single-edged sword half drawn from the scabbard, wisps of shadow. No text.
```
**`retratos/envenenador-<PESSOA>b.png`** (Envenenador)
```
Edit the attached image. Keep the same person, face, hairstyle, pose, framing, lighting and art style. Change ONLY the outfit and the weapon to: hood and cloth wraps, a blowpipe and darts, a small venomous snake coiled around the forearm, sickly green mist. No text.
```

---

## 2. Inimigos comuns (`img/inimigos/`)

Até o nível 100 os inimigos são **humanos e feras** (guerra, mercenários, cavalaria). Só as Terras Veladas têm demônios.

**Variações:** o arquivo principal é `<nome>.png`. Você pode criar `<nome>-2.png` e `<nome>-3.png`, e o jogo sorteia uma por missão. Para fazer a variação, **anexe a imagem principal** e use a linha de variação. Humanos têm 3 variações; feras e demônios têm 2.

### Vale de Valmora (nível 1+)

**`inimigos/saqueador-faminto.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a starving looter in rags with a rusty cleaver, hollow cheeks, wild eyes.
```
*Variação* **`inimigos/saqueador-faminto-2.png`**: anexe `saqueador-faminto.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/saqueador-faminto-3.png`**: anexe `saqueador-faminto.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/lobo-cinzento.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a huge grey wolf, snarling, scarred muzzle, ash on the fur (animal, no human).
```
*Variação* **`inimigos/lobo-cinzento-2.png`**: anexe `lobo-cinzento.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same species and role, but different fur/hide color, different scars and a different pose. Same framing and art style. No text.
```
**`inimigos/desertor.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: an army deserter in a torn faction tabard, broken spear, guilty paranoid look.
```
*Variação* **`inimigos/desertor-2.png`**: anexe `desertor.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/desertor-3.png`**: anexe `desertor.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/contrabandista-de-sal.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a salt smuggler with a heavy sack and a hook knife, sunburnt face, salt-crusted cloak.
```
*Variação* **`inimigos/contrabandista-de-sal-2.png`**: anexe `contrabandista-de-sal.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/contrabandista-de-sal-3.png`**: anexe `contrabandista-de-sal.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/cao-de-guerra-solto.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a massive war-dog with a spiked iron collar and torn leather barding, foaming jaws (animal).
```
*Variação* **`inimigos/cao-de-guerra-solto-2.png`**: anexe `cao-de-guerra-solto.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same species and role, but different fur/hide color, different scars and a different pose. Same framing and art style. No text.
```
**`inimigos/ladrao-de-estrada.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a highway robber with a cloth mask and a crossbow pistol, wide-brimmed hat.
```
*Variação* **`inimigos/ladrao-de-estrada-2.png`**: anexe `ladrao-de-estrada.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/ladrao-de-estrada-3.png`**: anexe `ladrao-de-estrada.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
### Estrada do Sal (nível 10+)

**`inimigos/mercenario-rival.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a rival sellsword with a mismatched armor set and a falchion, cocky grin, red sash.
```
*Variação* **`inimigos/mercenario-rival-2.png`**: anexe `mercenario-rival.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/mercenario-rival-3.png`**: anexe `mercenario-rival.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/salteador-montado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a mounted raider on a dark horse, lance and round shield, dust cloud.
```
*Variação* **`inimigos/salteador-montado-2.png`**: anexe `salteador-montado.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/salteador-montado-3.png`**: anexe `salteador-montado.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/besteiro-renegado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a renegade crossbowman reloading a heavy crossbow, kettle helmet, quilted jacket.
```
*Variação* **`inimigos/besteiro-renegado-2.png`**: anexe `besteiro-renegado.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/besteiro-renegado-3.png`**: anexe `besteiro-renegado.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/urso-das-escarpas.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a colossal cliff bear standing on hind legs, broken arrows stuck in its hide (animal).
```
*Variação* **`inimigos/urso-das-escarpas-2.png`**: anexe `urso-das-escarpas.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same species and role, but different fur/hide color, different scars and a different pose. Same framing and art style. No text.
```
**`inimigos/cobrador-de-pedagio.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a brutish toll collector with a spiked club and a coin pouch, iron chain across the chest.
```
*Variação* **`inimigos/cobrador-de-pedagio-2.png`**: anexe `cobrador-de-pedagio.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/cobrador-de-pedagio-3.png`**: anexe `cobrador-de-pedagio.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/batedor-inimigo.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: an enemy scout with a short bow, light leather and a hooded grey cloak, crouching.
```
*Variação* **`inimigos/batedor-inimigo-2.png`**: anexe `batedor-inimigo.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/batedor-inimigo-3.png`**: anexe `batedor-inimigo.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
### Marcha de Ferro (nível 25+)

**`inimigos/soldado-do-barao-ormund.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a baron's foot soldier in a yellow-and-black tabard over mail, halberd, open helmet.
```
*Variação* **`inimigos/soldado-do-barao-ormund-2.png`**: anexe `soldado-do-barao-ormund.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/soldado-do-barao-ormund-3.png`**: anexe `soldado-do-barao-ormund.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/cavaleiro-andante.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a wandering knight in worn mismatched plate, faded heraldry, longsword, proud scarred face.
```
*Variação* **`inimigos/cavaleiro-andante-2.png`**: anexe `cavaleiro-andante.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/cavaleiro-andante-3.png`**: anexe `cavaleiro-andante.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/lanceiro-veterano.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a veteran pikeman, long spear, dented brigandine, grey beard, calm and dangerous.
```
*Variação* **`inimigos/lanceiro-veterano-2.png`**: anexe `lanceiro-veterano.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/lanceiro-veterano-3.png`**: anexe `lanceiro-veterano.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/campeao-de-duelos.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a tournament duel champion, ornate breastplate, rapier and buckler, arrogant smile.
```
*Variação* **`inimigos/campeao-de-duelos-2.png`**: anexe `campeao-de-duelos.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/campeao-de-duelos-3.png`**: anexe `campeao-de-duelos.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/sargento-de-cerco.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a siege sergeant shouting orders, heavy maul, soot-covered armor, burning siege in the background glow.
```
*Variação* **`inimigos/sargento-de-cerco-2.png`**: anexe `sargento-de-cerco.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/sargento-de-cerco-3.png`**: anexe `sargento-de-cerco.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/escudeiro-sanguinario.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a bloodthirsty squire, too-young face, oversized bloody axe, half armor.
```
*Variação* **`inimigos/escudeiro-sanguinario-2.png`**: anexe `escudeiro-sanguinario.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/escudeiro-sanguinario-3.png`**: anexe `escudeiro-sanguinario.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
### Fortaleza de Corvo-Alto (nível 45+)

**`inimigos/guarda-da-muralha.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a wall guard in a full kettle helm and long surcoat with a crow-tower emblem, glaive.
```
*Variação* **`inimigos/guarda-da-muralha-2.png`**: anexe `guarda-da-muralha.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/guarda-da-muralha-3.png`**: anexe `guarda-da-muralha.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/cavaleiro-pesado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a heavy armored knight in full gothic plate, closed visor, huge warhammer.
```
*Variação* **`inimigos/cavaleiro-pesado-2.png`**: anexe `cavaleiro-pesado.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/cavaleiro-pesado-3.png`**: anexe `cavaleiro-pesado.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/arqueiro-da-torre.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a tower archer on a battlement, longbow drawn, arrow nocked, quilted armor.
```
*Variação* **`inimigos/arqueiro-da-torre-2.png`**: anexe `arqueiro-da-torre.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/arqueiro-da-torre-3.png`**: anexe `arqueiro-da-torre.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/carcereiro.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a fat jailer with a hood, ring of keys and a barbed whip, leather apron stained dark.
```
*Variação* **`inimigos/carcereiro-2.png`**: anexe `carcereiro.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/carcereiro-3.png`**: anexe `carcereiro.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/engenheiro-de-cerco.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a siege engineer with goggles, burn scars, a firepot bomb in hand and tools on the belt.
```
*Variação* **`inimigos/engenheiro-de-cerco-2.png`**: anexe `engenheiro-de-cerco.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/engenheiro-de-cerco-3.png`**: anexe `engenheiro-de-cerco.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/capitao-da-guarnicao.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a garrison captain in polished plate and red cape, bastard sword, veteran officer.
```
*Variação* **`inimigos/capitao-da-guarnicao-2.png`**: anexe `capitao-da-guarnicao.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/capitao-da-guarnicao-3.png`**: anexe `capitao-da-guarnicao.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
### Corte de Aurélia (nível 70+)

**`inimigos/assassino-da-corte.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a court assassin dressed as a noble servant, hidden stiletto, porcelain-white mask.
```
*Variação* **`inimigos/assassino-da-corte-2.png`**: anexe `assassino-da-corte.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/assassino-da-corte-3.png`**: anexe `assassino-da-corte.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/guarda-real.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a royal guard in gilded plate, tall plumed helmet, ceremonial but deadly partisan.
```
*Variação* **`inimigos/guarda-real-2.png`**: anexe `guarda-real.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/guarda-real-3.png`**: anexe `guarda-real.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/inquisidor.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a church inquisitor in black and red robes, wide hat, torch and a heavy book of law, fanatic eyes.
```
*Variação* **`inimigos/inquisidor-2.png`**: anexe `inquisidor.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/inquisidor-3.png`**: anexe `inquisidor.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/cultista-do-sol-velado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a cultist of a veiled sun, robe with an eclipsed-sun symbol, face hidden by a cloth veil, ritual dagger.
```
*Variação* **`inimigos/cultista-do-sol-velado-2.png`**: anexe `cultista-do-sol-velado.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/cultista-do-sol-velado-3.png`**: anexe `cultista-do-sol-velado.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/espadachim-mascarado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a masked swordsman with a long coat and a rapier, black lacquered mask, elegant fencing stance.
```
*Variação* **`inimigos/espadachim-mascarado-2.png`**: anexe `espadachim-mascarado.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/espadachim-mascarado-3.png`**: anexe `espadachim-mascarado.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
**`inimigos/nobre-duelista.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a noble duelist in rich velvet doublet and a jeweled sword, contemptuous expression.
```
*Variação* **`inimigos/nobre-duelista-2.png`**: anexe `nobre-duelista.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but a different person: different face, age and build, different armor colors and details. Same framing and art style. No text.
```
*Variação* **`inimigos/nobre-duelista-3.png`**: anexe `nobre-duelista.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors. Same framing and art style. No text.
```
### Terras Veladas (nível 100+)

**`inimigos/velado-menor.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a lesser demon, gaunt grey humanoid with a face hidden by stretched skin like a veil, too many teeth, long claws.
```
*Variação* **`inimigos/velado-menor-2.png`**: anexe `velado-menor.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same kind of creature, but a different mutation, different color of flesh and glow, different pose. Same framing and art style. No text.
```
**`inimigos/cao-de-carne.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a skinless flesh-hound demon, exposed muscle, multiple eyes, bone spikes along the spine.
```
*Variação* **`inimigos/cao-de-carne-2.png`**: anexe `cao-de-carne.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same kind of creature, but a different mutation, different color of flesh and glow, different pose. Same framing and art style. No text.
```
**`inimigos/abominacao.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a towering abomination made of fused bodies, many arms, mouths on the torso, grotesque body horror.
```
*Variação* **`inimigos/abominacao-2.png`**: anexe `abominacao.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same kind of creature, but a different mutation, different color of flesh and glow, different pose. Same framing and art style. No text.
```
**`inimigos/cavaleiro-oco.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a hollow knight, empty ancient armor animated by black smoke, glowing red eyes inside the visor, rusted greatsword.
```
*Variação* **`inimigos/cavaleiro-oco-2.png`**: anexe `cavaleiro-oco.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same kind of creature, but a different mutation, different color of flesh and glow, different pose. Same framing and art style. No text.
```
**`inimigos/coro-de-ossos.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a choir of bones, a cluster of skeletal figures fused together singing, ribcages and skulls, pale ghost light.
```
*Variação* **`inimigos/coro-de-ossos-2.png`**: anexe `coro-de-ossos.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same kind of creature, but a different mutation, different color of flesh and glow, different pose. Same framing and art style. No text.
```
**`inimigos/arauto-do-veu.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a herald of the veil, tall thin demonic priest with an eyeless face and a torn veil, holding a black bell.
```
*Variação* **`inimigos/arauto-do-veu-2.png`**: anexe `arauto-do-veu.png` e peça:
```
Use the attached image as reference for style and enemy type. Create a new variant: Same kind of creature, but a different mutation, different color of flesh and glow, different pose. Same framing and art style. No text.
```

---

## 3. Chefes dos capítulos (`img/chefes/`)

Os chefes são únicos, sem variação.

### Ato I · Sangue e Ferro · Cap. "Cinzas de Valmora" (nível 1)

**`chefes/brogan-dente-podre.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: a fat brutal raider chieftain with rotten teeth, bear-skin cloak, notched butcher axe, the village of Valmora burning behind him.
```
### Ato I · Sangue e Ferro · Cap. "O Preço da Espada" (nível 5)

**`chefes/sargento-vorn.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: a hard mercenary drill sergeant, shaved head with scars, chain mail and a crow-emblem cloak, wooden training sword and a real sword on the belt, tough but fair.
```
### Ato I · Sangue e Ferro · Cap. "A Estrada do Sal" (nível 10)

**`chefes/capitao-mao-vermelha.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: a bandit captain whose right gauntlet is painted blood-red, crossbow, long coat, cruel smile.
```
### Ato I · Sangue e Ferro · Cap. "O Cerco de Pedravelha" (nível 15)

**`chefes/castelao-de-pedravelha.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: an aging castellan of a stone fortress, heavy old plate, a giant two-handed hammer, iron grey beard, castle gate behind.
```
### Ato I · Sangue e Ferro · Cap. "Os Cães do Barão" (nível 20)

**`chefes/sir-gareth-o-cao-negro.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: a black knight with a hound-shaped helmet, black plate armor, a pack of war dogs at his feet, flail.
```
### Ato I · Sangue e Ferro · Cap. "O Senhor da Guerra" (nível 25)

**`chefes/ulfrik-senhor-da-guerra.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: a giant northern warlord, braided beard, horned helm, fur and iron, enormous greataxe, war banners.
```
### Ato II · A Coroa Dividida · Cap. "O Torneio de Aurélia" (nível 30)

**`chefes/sir-cedric-campeao-do-lirio.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: a handsome tournament champion knight, white and silver plate with a lily emblem, lance and shield, golden hair, cold pride.
```
### Ato II · A Coroa Dividida · Cap. "A Ponte de Hart" (nível 40)

**`chefes/general-morvan.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: an old cunning general in dark blue plate with a fur collar, map case, commanding cavalry behind him on a bridge.
```
### Ato II · A Coroa Dividida · Cap. "O Cerco de Corvo-Alto" (nível 50)

**`chefes/torre-guardiao-da-muralha.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: a colossal man nicknamed 'the Tower', twice the size of a man, full siege armor, a battering-ram-like hammer.
```
### Ato II · A Coroa Dividida · Cap. "A Ordem do Lírio Negro" (nível 60)

**`chefes/grao-mestre-aurel.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: the grandmaster of a dark knightly order, black plate with a black lily emblem, long greatsword, ascetic scarred face.
```
### Ato III · Cinzas do Trono · Cap. "Veneno na Corte" (nível 70)

**`chefes/mestre-das-sombras.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: a spymaster in layered black silks, many hidden blades, half-face mask, shadows bending around him.
```
### Ato III · Cinzas do Trono · Cap. "O Bispo e o Rei" (nível 80)

**`chefes/inquisidor-malec.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: a high inquisitor in crimson robes and iron mitre, burning censer, a staff with hooked blade, zealot.
```
### Ato III · Cinzas do Trono · Cap. "A Traição de Vorn" (nível 90)

**`chefes/vorn-o-renegado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: the former drill sergeant now a traitor, older, half his face burned, corrupted armor with a cracked crow emblem, sword glowing faintly red.
```
### O Eclipse · Cap. "A Noite Sem Aurora" (nível 100)

**`chefes/o-primeiro-velado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: the first demon of the eclipse, enormous elegant horror, a body of dark silk-like flesh, a face hidden by a living veil, huge black wings, an eclipsed sun behind.
```
### Ato IV · Caçador de Demônios · Cap. "A Catedral Afundada" (nível 110)

**`chefes/bispo-serafim-arauto-do-veu.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame.
Subject: a corrupted bishop fused with demonic flesh, six wing-like arms, golden mitre cracked, standing in a sunken flooded cathedral.
```

---

## 4. Cenários (`img/cenas/`)

Os cenários aparecem como banner no topo de cada tela, com o texto por cima do lado esquerdo.

**`cenas/login.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: a burning medieval village at night under a huge dark eclipse ring in a blood-red sky, a lone mercenary silhouette on a hill (small, in the distance), crows.
```
**`cenas/valmora.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: Valmora valley: burned village ruins, smoking timber houses, a broken windmill, fields of ash at dusk.
```
**`cenas/estrada.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: the Salt Road: a muddy road through a dark pine forest at night, a gallows tree with crows, torches of a distant caravan.
```
**`cenas/marcha.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: Iron March: a vast war camp and battlefield, tents, banners, siege towers, cavalry charge in the far distance, overcast sky.
```
**`cenas/corvo-alto.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: Corvo-Alto fortress: a massive grey fortress on a cliff during a siege, catapults, fires on the walls, storm clouds.
```
**`cenas/aurelia.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: the Court of Aurelia: a gothic royal capital with cathedral spires, golden light inside, dark intrigue mood, rain on marble streets.
```
**`cenas/terras-veladas.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: the Veiled Lands: a nightmarish landscape after the eclipse, twisted black trees, flesh-like ground, a dead red sun hidden behind a veil, impossible spires.
```
**`cenas/trabalho.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: a mercenary camp at night: campfire, men sharpening blades, a gravedigger in the background, tired and grim mood.
```
**`cenas/roteiro.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: a war table in a tent: battle map with carved wooden pieces, candles, daggers stuck in the table.
```
**`cenas/duelos.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: a muddy duel ring surrounded by spectators with torches in a rain-soaked village square.
```
**`cenas/arena.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: a blood-stained gladiator arena of old stone, crowd in shadow, sand, chains, two banners.
```
**`cenas/ranking.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: a hall of fame: a wall of shields, trophies, broken swords and skulls of famous foes, candlelight.
```
**`cenas/ferreiro.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: a blacksmith forge, glowing anvil, sparks, weapons and armor hanging on the walls.
```
**`cenas/mercado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: a black market in a candlelit crypt, merchants in hoods, cages, strange relics, red velvet.
```
**`cenas/cronica.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side.
Subject: an old chronicler's desk with a huge open book, quill, wax seal, a window showing a distant burning castle.
```

---

## 5. Itens (`img/itens/`)

Um ícone fixo por tipo de item; a raridade já aparece pela cor da borda no jogo. Os ícones genéricos por slot (`arma.png`, `elmo.png`…) servem para itens sem ícone próprio.

Para economizar, peça vários de uma vez: *"Create a sprite sheet of 4 separate item icons in a 2x2 grid, each on flat black background: …"*. Depois recorte cada um.

**`itens/espada-bastarda.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a bastard sword with leather grip.
```
**`itens/machado-de-guerra.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a war axe.
```
**`itens/montante.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a huge two-handed greatsword.
```
**`itens/maca-cravejada.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a spiked mace.
```
**`itens/falcione.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a falchion.
```
**`itens/mangual.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a flail with spiked ball and chain.
```
**`itens/arco-longo.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a yew longbow.
```
**`itens/besta-pesada.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a heavy crossbow.
```
**`itens/cajado-de-freixo.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: an ash-wood staff with an ember at the tip.
```
**`itens/adagas-gemeas.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a pair of crossed curved daggers.
```
**`itens/lanca-de-cavalaria.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a cavalry lance with a small pennant.
```
**`itens/elmo-de-balde.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a bucket-shaped great helm.
```
**`itens/capuz-de-malha.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a chainmail coif.
```
**`itens/elmo-fechado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a closed visored helmet.
```
**`itens/mascara-de-ferro.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: an iron face mask.
```
**`itens/gibao-acolchoado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a quilted gambeson.
```
**`itens/cota-de-malha.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a chainmail shirt.
```
**`itens/couraca-amassada.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a dented steel breastplate.
```
**`itens/armadura-de-placas.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a full plate cuirass with pauldrons.
```
**`itens/manoplas.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: steel gauntlets.
```
**`itens/luvas-de-couro-cru.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: rawhide gloves.
```
**`itens/bracadeiras.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: leather bracers with metal studs.
```
**`itens/botas-de-marcha.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: worn marching boots.
```
**`itens/grevas.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: steel greaves.
```
**`itens/sapatos-de-ferro.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: iron sabatons.
```
**`itens/relicario.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a small golden reliquary pendant.
```
**`itens/dente-de-lobo.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a wolf-fang necklace.
```
**`itens/rosario-partido.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a broken rosary.
```
**`itens/olho-de-vidro.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a glass eye pendant on a chain.
```
**`itens/anel-de-sinete.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a signet ring.
```
**`itens/aro-de-osso.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a ring carved from bone.
```
**`itens/anel-do-juramento.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a blackened ring with a red glowing rune.
```
**`itens/elo-de-corrente.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a ring made of a chain link.
```
**`itens/arma.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a rusty short sword, simple and worn.
```
**`itens/elmo.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a simple iron helmet, simple and worn.
```
**`itens/armadura.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a torn leather jerkin, simple and worn.
```
**`itens/luvas.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: leather gloves, simple and worn.
```
**`itens/botas.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: leather boots, simple and worn.
```
**`itens/amuleto.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: a simple amulet, simple and worn.
```
**`itens/anel.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects.
Subject: an iron ring, simple and worn.
```
