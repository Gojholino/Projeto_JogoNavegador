# Prompts de arte para o Gemini

Guia para gerar as imagens do **Juramento de Cinzas** no Gemini e encaixá-las no jogo sem mexer em código.

## Como funciona no jogo

- Toda imagem vai para `jogo/web/img/<pasta>/<nome>.png`. Também aceita `.webp` e `.jpg`.
- O servidor procura as imagens quando inicia. **Reinicie o servidor** (feche e rode o `iniciar.bat` de novo) e dê Ctrl+F5.
- Imagem que não existe continua aparecendo como o desenho SVG atual. Dá para ir trocando aos poucos.
- O **nome do arquivo tem que ser exatamente o da lista**: minúsculo, sem acento, com hífen.

## Especificações

| Tipo | Pasta | Proporção | Tamanho sugerido |
|---|---|---|---|
| Retrato de classe | `retratos/` | 3:4 vertical | 768×1024 |
| Inimigo comum | `inimigos/` | 3:4 vertical | 768×1024 |
| Chefe de capítulo | `chefes/` | 3:4 vertical | 768×1024 |
| Cenário / banner | `cenas/` | 16:9 | 1920×1080 |
| Item (ícone) | `itens/` | 1:1 | 512×512 |

- Os ícones de item vêm em fundo preto chapado. No jogo o fundo já é escuro, então funciona direto. Se quiser fundo transparente, passe num removedor de fundo e salve como `.png`.
- Converta para `.webp` (qualidade 80–85) para o jogo carregar rápido. Cada imagem deve ficar abaixo de ~300 KB.

## Dicas para manter tudo com a mesma cara

1. **Comece pelo `recruta`.** Gere várias versões até gostar de uma. Essa imagem vira a **referência de estilo**.
2. Nos próximos prompts, **anexe a imagem de referência** no Gemini e comece a mensagem com:
   *"Use the attached image as the style reference: same rendering, line work, palette and lighting. Create a new image:"*
3. Gere em lotes do mesmo tipo (todos os retratos, depois todos os inimigos…). Assim o estilo varia menos.
4. Se sair texto ou letra na imagem, repita: *"no text, no letters"*. Se sair 3D ou "realista" demais, reforce: *"hand-painted 2D illustration, ink linework"*.
5. Os prompts estão em inglês de propósito: geradores de imagem obedecem melhor em inglês.

## Bloco de estilo mestre

Este bloco já vem dentro de todos os prompts abaixo. Use-o também se quiser criar algo novo:

```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.
```

---

## 1. Retratos de classe (`img/retratos/`)

Linha de evolução: Recruta → (nv 10) Guerreiro / Arqueiro / Mago / Assassino → (nv 30) especializações.
Dica: mantenha o **mesmo personagem-base** do recruta nas classes. Anexe o retrato do recruta e diga *"same person, now evolved into:"*.

**`retratos/recruta.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame.
Subject: a young ragged mercenary recruit, survivor of a burned village, patched gambeson, rusty short sword, bandaged hands, ash on the face, determined haunted eyes.
```
**`retratos/guerreiro.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame.
Subject: a battle-hardened sellsword, dented plate over chainmail, huge two-handed sword resting on the shoulder, broad shoulders, scarred jaw, torn grey cloak with a crow emblem.
```
**`retratos/barbaro.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame.
Subject: a savage berserker, bare scarred torso with fur mantle and horned iron helm, enormous double-bitted war axe, war paint, veins bulging, feral rage in the eyes, blood spatter.
```
**`retratos/paladino.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame.
Subject: a grim holy knight, heavy engraved plate armor, tower shield with a faded sun sigil, flanged mace, a pale golden halo of light behind the head, stern old soldier face.
```
**`retratos/arqueiro.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame.
Subject: a lean mercenary archer, leather brigandine and hood, longbow in hand, quiver of black-fletched arrows, sharp cold eyes, mud on the boots.
```
**`retratos/patrulheiro.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame.
Subject: a wilderness ranger and tracker, layered furs and green-grey cloak, longbow, hatchet on the belt, wolf pelt on the shoulders, weathered bearded face.
```
**`retratos/atirador.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame.
Subject: an elite crossbow marksman, heavy siege crossbow with crank, steel-reinforced leather coat, monocular scope-like brass lens over one eye, calm deadly expression.
```
**`retratos/mago.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame.
Subject: a heretic battle-mage, stained dark robes over a leather vest, ash-wood staff with a small burning ember at the tip, forbidden tome chained to the belt, sunken intense eyes.
```
**`retratos/elementalista.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame.
Subject: an elemental sorcerer, robes scorched at the edges, one hand wreathed in fire and the other crackling with blue lightning, floating embers and ice shards around, glowing eyes.
```
**`retratos/necromante.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame.
Subject: a pale necromancer, black and bone-white tattered robes, staff topped with a human skull, faint green soul-light, bone charms and rib-cage pauldron, gaunt face.
```
**`retratos/assassino.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame.
Subject: a hooded assassin, dark leather and wrapped cloth, twin curved daggers, face half covered by a mask, only cold eyes visible, crouched ready to strike.
```
**`retratos/lamina.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame.
Subject: a shadow blademaster, sleek black armor plates over leather, long thin sword and a parrying dagger, tattered scarf flowing, motion blur of shadow trailing the blades.
```
**`retratos/envenenador.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame.
Subject: a poisoner assassin, dark green-black hood, plague-doctor style half-mask, vials of glowing green poison on the bandolier, dripping dagger, sickly green mist.
```

---

## 2. Inimigos comuns (`img/inimigos/`)

Até o nível 100 os inimigos são **humanos e feras** (guerra, mercenários, cavalaria). Só as Terras Veladas têm demônios.

### Vale de Valmora (nível 1+)

**`inimigos/saqueador-faminto.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a starving looter in rags with a rusty cleaver, hollow cheeks, wild eyes.
```
**`inimigos/lobo-cinzento.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a huge grey wolf, snarling, scarred muzzle, ash on the fur (animal, no human).
```
**`inimigos/desertor.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: an army deserter in a torn faction tabard, broken spear, guilty paranoid look.
```
**`inimigos/contrabandista-de-sal.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a salt smuggler with a heavy sack and a hook knife, sunburnt face, salt-crusted cloak.
```
**`inimigos/cao-de-guerra-solto.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a massive war-dog with a spiked iron collar and torn leather barding, foaming jaws (animal).
```
**`inimigos/ladrao-de-estrada.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a highway robber with a cloth mask and a crossbow pistol, wide-brimmed hat.
```
### Estrada do Sal (nível 10+)

**`inimigos/mercenario-rival.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a rival sellsword with a mismatched armor set and a falchion, cocky grin, red sash.
```
**`inimigos/salteador-montado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a mounted raider on a dark horse, lance and round shield, dust cloud.
```
**`inimigos/besteiro-renegado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a renegade crossbowman reloading a heavy crossbow, kettle helmet, quilted jacket.
```
**`inimigos/urso-das-escarpas.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a colossal cliff bear standing on hind legs, broken arrows stuck in its hide (animal).
```
**`inimigos/cobrador-de-pedagio.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a brutish toll collector with a spiked club and a coin pouch, iron chain across the chest.
```
**`inimigos/batedor-inimigo.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: an enemy scout with a short bow, light leather and a hooded grey cloak, crouching.
```
### Marcha de Ferro (nível 25+)

**`inimigos/soldado-do-barao-ormund.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a baron's foot soldier in a yellow-and-black tabard over mail, halberd, open helmet.
```
**`inimigos/cavaleiro-andante.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a wandering knight in worn mismatched plate, faded heraldry, longsword, proud scarred face.
```
**`inimigos/lanceiro-veterano.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a veteran pikeman, long spear, dented brigandine, grey beard, calm and dangerous.
```
**`inimigos/campeao-de-duelos.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a tournament duel champion, ornate breastplate, rapier and buckler, arrogant smile.
```
**`inimigos/sargento-de-cerco.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a siege sergeant shouting orders, heavy maul, soot-covered armor, burning siege in the background glow.
```
**`inimigos/escudeiro-sanguinario.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a bloodthirsty squire, too-young face, oversized bloody axe, half armor.
```
### Fortaleza de Corvo-Alto (nível 45+)

**`inimigos/guarda-da-muralha.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a wall guard in a full kettle helm and long surcoat with a crow-tower emblem, glaive.
```
**`inimigos/cavaleiro-pesado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a heavy armored knight in full gothic plate, closed visor, huge warhammer.
```
**`inimigos/arqueiro-da-torre.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a tower archer on a battlement, longbow drawn, arrow nocked, quilted armor.
```
**`inimigos/carcereiro.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a fat jailer with a hood, ring of keys and a barbed whip, leather apron stained dark.
```
**`inimigos/engenheiro-de-cerco.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a siege engineer with goggles, burn scars, a firepot bomb in hand and tools on the belt.
```
**`inimigos/capitao-da-guarnicao.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a garrison captain in polished plate and red cape, bastard sword, veteran officer.
```
### Corte de Aurélia (nível 70+)

**`inimigos/assassino-da-corte.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a court assassin dressed as a noble servant, hidden stiletto, porcelain-white mask.
```
**`inimigos/guarda-real.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a royal guard in gilded plate, tall plumed helmet, ceremonial but deadly partisan.
```
**`inimigos/inquisidor.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a church inquisitor in black and red robes, wide hat, torch and a heavy book of law, fanatic eyes.
```
**`inimigos/cultista-do-sol-velado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a cultist of a veiled sun, robe with an eclipsed-sun symbol, face hidden by a cloth veil, ritual dagger.
```
**`inimigos/espadachim-mascarado.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a masked swordsman with a long coat and a rapier, black lacquered mask, elegant fencing stance.
```
**`inimigos/nobre-duelista.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a noble duelist in rich velvet doublet and a jeweled sword, contemptuous expression.
```
### Terras Veladas (nível 100+)

**`inimigos/velado-menor.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a lesser demon, gaunt grey humanoid with a face hidden by stretched skin like a veil, too many teeth, long claws.
```
**`inimigos/cao-de-carne.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a skinless flesh-hound demon, exposed muscle, multiple eyes, bone spikes along the spine.
```
**`inimigos/abominacao.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a towering abomination made of fused bodies, many arms, mouths on the torso, grotesque body horror.
```
**`inimigos/cavaleiro-oco.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a hollow knight, empty ancient armor animated by black smoke, glowing red eyes inside the visor, rusted greatsword.
```
**`inimigos/coro-de-ossos.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a choir of bones, a cluster of skeletal figures fused together singing, ribcages and skulls, pale ghost light.
```
**`inimigos/arauto-do-veu.png`**
```
Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border.

Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame.
Subject: a herald of the veil, tall thin demonic priest with an eyeless face and a torn veil, holding a black bell.
```

---

## 3. Chefes dos capítulos (`img/chefes/`)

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

Cada tipo de item tem seu ícone. Os ícones genéricos por slot (`arma.png`, `elmo.png`…) servem para itens sem ícone próprio, como os itens iniciais.

Para economizar, você pode pedir vários de uma vez: *"Create a sprite sheet of 4 separate item icons in a 2x2 grid, each on flat black background: …"*. Depois recorte cada um.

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
