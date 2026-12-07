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
| Personagem do jogador | ver PERSONAGEM_CAMADAS.md | 3:4 vertical | 768×1024 |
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

## 1. Retratos do jogador (galeria)

O jogador escolhe uma **pessoa** da galeria. Cada pessoa tem um retrato de **recruta** e **3 estágios** para cada classe (guerreiro, arqueiro, mago, assassino), liberados nos níveis 10, 30, 60.
A evolução é **pé no chão**: de novato a veterano e depois a capitão. Nada de armadura dourada ou mágica, porque o jogo vai crescer com novos estágios depois.

Nomes dos arquivos (pasta `web/img/retratos/`):
- `<pessoa>-recruta.png`
- `<pessoa>-<classe>-<estágio>.png`, ex.: `viuva-guerreiro-2.png`

Pessoas cadastradas no jogo: `sobrevivente` (O Sobrevivente), `ruivo` (Barba Rubra), `cinzas` (Filho das Cinzas), `viuva` (A Viúva), `raposa` (Raposa), `geada` (Geada), `lobo` (Lobo Velho, premium), `corvo` (Dama Corvo, premium).
Falta uma imagem? O jogo usa o estágio anterior, depois o recruta e, por fim, um desenho em vetor parecido com a pessoa. Dá para gerar aos poucos.

**Como gerar:** numa conversa do Gemini, **anexe a imagem original da pessoa** e use o prompt abaixo, trocando a roupa pela linha da tabela.
Comece pelo recruta e pelo estágio I das 4 classes (5 imagens por pessoa).

```
Use the attached image as the character reference: keep exactly the same person (face, hairstyle, skin tone, scars, age, build). Keep the same art style, a waist-up portrait in vertical 3:4, centered, facing the viewer, with a dark smoky background.
Show this person as: CLASSE, stage ESTÁGIO of a grounded, realistic progression (mercenary company in a medieval war; no glowing or magical armor, no gold, nothing legendary).
Outfit and weapon: ROUPA.
No text, no frame, no watermark.
```

| Arquivo | CLASSE | ESTÁGIO | ROUPA |
|---|---|---|---|
| `<pessoa>-recruta.png` | a new recruit | 0 (starting) | a patched quilted gambeson with a rope belt, a rusty short sword, ash smeared on the face |
| `<pessoa>-guerreiro-1.png` | a warrior | 1 | padded gambeson with a mail shirt, a dented iron kettle helmet held under the arm, a plain arming sword and a round wooden shield |
| `<pessoa>-guerreiro-2.png` | a veteran warrior | 2 | mismatched steel breastplate over mail, scarred leather pauldrons, a longsword with a worn grip, a torn grey company cloak |
| `<pessoa>-guerreiro-3.png` | a warrior captain | 3 | a well-kept steel cuirass with simple engraved edges, steel pauldrons, a bastard sword, a grey cloak fastened with a crow brooch, a red officer's sash |
| `<pessoa>-arqueiro-1.png` | an archer | 1 | a quilted jacket and a simple hood, a self bow and a small quiver |
| `<pessoa>-arqueiro-2.png` | a veteran archer | 2 | leather brigandine and bracers, a yew longbow, a quiver of black-fletched arrows, a hunting knife |
| `<pessoa>-arqueiro-3.png` | an archer captain | 3 | fitted dark leather armor with mail at the shoulders, a fine recurve longbow, a crow brooch on the cloak |
| `<pessoa>-mago-1.png` | a hedge mage | 1 | a plain hooded wool robe, a rough walking staff, a small book tied to the belt |
| `<pessoa>-mago-2.png` | a battle mage | 2 | a dark stained robe over a leather vest, an ash-wood staff with a faint ember at the tip, pouches and scrolls |
| `<pessoa>-mago-3.png` | a mage of the company | 3 | a layered dark robe with modest silver trim, a carved staff with a small steady flame, a chained tome at the hip |
| `<pessoa>-assassino-1.png` | a cutthroat | 1 | dark patched clothes, a cloth hood, a single long knife |
| `<pessoa>-assassino-2.png` | a veteran assassin | 2 | a dark leather jerkin, a face scarf, twin daggers on the belt, throwing knives on a strap |
| `<pessoa>-assassino-3.png` | a master assassin | 3 | fitted black leather with a few reinforced plates, hood and half mask, a pair of fine curved daggers |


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
