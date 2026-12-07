"""Gera docs/PROMPTS_GEMINI.md a partir do conteúdo do jogo.

Rodar (na pasta jogo/):  python docs/gerar_prompts.py
Os nomes de arquivo saem dos nomes em servidor/dados.py, então nunca ficam fora de sincronia.
"""
import os
import re
import sys
import unicodedata

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from servidor import dados as D  # noqa: E402


def slug(t):
    t = "".join(c for c in unicodedata.normalize("NFD", t) if not unicodedata.combining(c))
    return re.sub(r"^-|-$", "", re.sub(r"[^a-z0-9]+", "-", t.lower()))


ESTILO = """Dark medieval fantasy 2D illustration for a browser RPG. Painterly digital art that fuses two looks: (1) gritty seinen-manga ink work — heavy black linework, dense cross-hatching, scratchy textures, grim weathered faces, scars, dirt and dried blood; (2) chunky high-fantasy strategy-game proportions — oversized pauldrons and gauntlets, massive weapons, bold readable silhouettes, slightly exaggerated heroic shapes. Muted palette of ash grey, charcoal, rust, bruised purple and dried-blood red, with small accents of tarnished gold and ember orange. Dramatic low-key lighting, strong rim light, smoke, embers and ash in the air. Hand-painted texture, no photorealism, no 3D render look, no cute or chibi style, no text, no letters, no watermark, no signature, no logo, no frame or border."""

RET = "Player character portrait, vertical 3:4 composition, waist-up, centered, facing the viewer at a slight 3/4 angle, plain dark smoky background with a faint red glow behind the head, character fills most of the frame. Practical, battle-worn gear that fully covers the torso (no revealing armor)."
INI = "Enemy portrait, vertical 3:4 composition, waist-up, centered, menacing pose toward the viewer, dark smoky background with a cold or reddish glow, character fills most of the frame."
CHE = "Boss portrait, vertical 3:4 composition, imposing low-angle waist-up shot, centered, epic and intimidating, dark background with strong dramatic backlight, character fills most of the frame."
CEN = "Wide landscape scene, 16:9, cinematic establishing shot, no characters in the foreground. Keep the LEFT 45% of the image darker and less detailed (game text will be written over it); put the main point of interest on the right side."
ITE = "Single game item icon, 1:1 square, the object centered and filling ~80% of the frame, slight 3/4 view, strong silhouette, painted with the same ink-and-paint style, on a flat solid pure black (#000000) background, no shadow on the ground, no other objects."

# As 6 "pessoas" que o jogador pode ser. O mesmo rosto atravessa todas as classes.
# (o desenho reserva do jogo segue isto: m2 barba, m3 coque, f1 cabelo longo, f2 coque, f3 trança)
PESSOAS = {
    "m1": "a man in his late 20s, short messy dark hair, stubble, a scar across the left eyebrow, olive skin, tired determined eyes",
    "m2": "a broad man in his 30s, long dark-red hair tied back, thick braided beard, fair freckled skin, broken nose",
    "m3": "a lean man in his 20s, head shaved on the sides with a short topknot, clean-shaven, dark brown skin, burn scar on the neck",
    "f1": "a woman in her late 20s, long straight black hair falling past the shoulders, a thin scar on the cheek, pale skin, cold grey eyes",
    "f2": "a woman in her 30s, auburn hair pulled into a tight high bun with loose strands, freckles, sun-tanned skin, a split lip scar",
    "f3": "a young woman, silver-white hair with shaved sides and one long braid over the shoulder, dark brown skin, piercing amber eyes",
}

# Roupa + arma de cada classe, em dois estilos (a/b). A arma do retrato é da classe, não do equipamento.
CLASSES = {
    "recruta": ("a patched quilted gambeson, a rusty short sword, bandaged hands, ash smeared on the face",
                "a worn leather jerkin with the hood down, a simple spear and a small round wooden shield"),
    "guerreiro": ("dented plate over chainmail, a huge two-handed greatsword resting on the shoulder, torn grey cloak with a crow emblem",
                  "scale mail and a grey crow-emblem tabard, a longsword and a battered kite shield"),
    "barbaro": ("a heavy fur mantle over leather, bare scarred arms, horned iron helm, an enormous double-bitted war axe, red war paint, blood spatter",
                "dark leather harness wrapped in chains, bone trophies, two notched hand axes, wild hair, feral rage"),
    "paladino": ("heavy engraved plate armor, tower shield with a faded sun sigil, flanged mace, a pale golden halo of light behind the head",
                 "a white tabard over plate, a long two-handed sword held point-down, prayer beads around the gauntlet, faint golden light"),
    "arqueiro": ("leather brigandine and a hood, a tall longbow, quiver of black-fletched arrows on the back",
                 "a quilted jacket and scarf, a recurve bow, a hip quiver, an arrow held between the fingers"),
    "patrulheiro": ("layered furs and a green-grey cloak, a longbow, a hatchet on the belt, a wolf pelt over the shoulders",
                    "a hooded moss-colored cloak, a short bow and a long hunting knife, antler trinkets, a hawk perched on the shoulder"),
    "atirador": ("a heavy siege crossbow with a crank, a steel-reinforced leather coat, a brass lens over one eye",
                 "a long dark coat and a wide-brimmed hat, two hand crossbows, a bandolier of bolts"),
    "mago": ("stained dark robes over a leather vest, an ash-wood staff with a small ember at the tip, a forbidden tome chained to the belt",
             "a hooded traveling cloak, a flame floating above the open palm, burned grimoire pages floating around"),
    "elementalista": ("robes scorched at the edges, one hand wreathed in fire and the other crackling with blue lightning, floating embers",
                      "layered robes with frost crystals on the shoulders, an ice-crusted staff, cold blue mist and swirling snow"),
    "necromante": ("black and bone-white tattered robes, a staff topped with a human skull, faint green soul-light, a rib-cage pauldron",
                   "grey burial-shroud robes, a long scythe, small spectral skulls orbiting, rusted chains"),
    "assassino": ("dark leather and wrapped cloth, twin curved daggers, lower face covered by a mask",
                  "a hooded black cloak, a single long knife held in reverse grip, throwing knives on a bandolier"),
    "lamina": ("sleek black armor plates over leather, a long thin sword and a parrying dagger, a tattered scarf flowing, shadow trailing the blades",
               "dark-red lacquered light armor, a curved single-edged sword half drawn from the scabbard, wisps of shadow"),
    "envenenador": ("a dark green-black hood, a plague-doctor style half-mask, vials of glowing green poison on a bandolier, a dripping dagger",
                    "hood and cloth wraps, a blowpipe and darts, a small venomous snake coiled around the forearm, sickly green mist"),
}

ROUPAS_ESTAGIO = [
    ("recruta", "a new recruit", "0 (starting)", "a patched quilted gambeson with a rope belt, a rusty short sword, ash smeared on the face"),
    ("guerreiro-1", "a warrior", "1", "padded gambeson with a mail shirt, a dented iron kettle helmet held under the arm, a plain arming sword and a round wooden shield"),
    ("guerreiro-2", "a veteran warrior", "2", "mismatched steel breastplate over mail, scarred leather pauldrons, a longsword with a worn grip, a torn grey company cloak"),
    ("guerreiro-3", "a warrior captain", "3", "a well-kept steel cuirass with simple engraved edges, steel pauldrons, a bastard sword, a grey cloak fastened with a crow brooch, a red officer's sash"),
    ("arqueiro-1", "an archer", "1", "a quilted jacket and a simple hood, a self bow and a small quiver"),
    ("arqueiro-2", "a veteran archer", "2", "leather brigandine and bracers, a yew longbow, a quiver of black-fletched arrows, a hunting knife"),
    ("arqueiro-3", "an archer captain", "3", "fitted dark leather armor with mail at the shoulders, a fine recurve longbow, a crow brooch on the cloak"),
    ("mago-1", "a hedge mage", "1", "a plain hooded wool robe, a rough walking staff, a small book tied to the belt"),
    ("mago-2", "a battle mage", "2", "a dark stained robe over a leather vest, an ash-wood staff with a faint ember at the tip, pouches and scrolls"),
    ("mago-3", "a mage of the company", "3", "a layered dark robe with modest silver trim, a carved staff with a small steady flame, a chained tome at the hip"),
    ("assassino-1", "a cutthroat", "1", "dark patched clothes, a cloth hood, a single long knife"),
    ("assassino-2", "a veteran assassin", "2", "a dark leather jerkin, a face scarf, twin daggers on the belt, throwing knives on a strap"),
    ("assassino-3", "a master assassin", "3", "fitted black leather with a few reinforced plates, hood and half mask, a pair of fine curved daggers"),
]

INIMIGOS = {
    "saqueador-faminto": "a starving looter in rags with a rusty cleaver, hollow cheeks, wild eyes",
    "lobo-cinzento": "a huge grey wolf, snarling, scarred muzzle, ash on the fur (animal, no human)",
    "desertor": "an army deserter in a torn faction tabard, broken spear, guilty paranoid look",
    "contrabandista-de-sal": "a salt smuggler with a heavy sack and a hook knife, sunburnt face, salt-crusted cloak",
    "cao-de-guerra-solto": "a massive war-dog with a spiked iron collar and torn leather barding, foaming jaws (animal)",
    "ladrao-de-estrada": "a highway robber with a cloth mask and a crossbow pistol, wide-brimmed hat",
    "mercenario-rival": "a rival sellsword with a mismatched armor set and a falchion, cocky grin, red sash",
    "salteador-montado": "a mounted raider on a dark horse, lance and round shield, dust cloud",
    "besteiro-renegado": "a renegade crossbowman reloading a heavy crossbow, kettle helmet, quilted jacket",
    "urso-das-escarpas": "a colossal cliff bear standing on hind legs, broken arrows stuck in its hide (animal)",
    "cobrador-de-pedagio": "a brutish toll collector with a spiked club and a coin pouch, iron chain across the chest",
    "batedor-inimigo": "an enemy scout with a short bow, light leather and a hooded grey cloak, crouching",
    "soldado-do-barao-ormund": "a baron's foot soldier in a yellow-and-black tabard over mail, halberd, open helmet",
    "cavaleiro-andante": "a wandering knight in worn mismatched plate, faded heraldry, longsword, proud scarred face",
    "lanceiro-veterano": "a veteran pikeman, long spear, dented brigandine, grey beard, calm and dangerous",
    "campeao-de-duelos": "a tournament duel champion, ornate breastplate, rapier and buckler, arrogant smile",
    "sargento-de-cerco": "a siege sergeant shouting orders, heavy maul, soot-covered armor, burning siege in the background glow",
    "escudeiro-sanguinario": "a bloodthirsty squire, too-young face, oversized bloody axe, half armor",
    "guarda-da-muralha": "a wall guard in a full kettle helm and long surcoat with a crow-tower emblem, glaive",
    "cavaleiro-pesado": "a heavy armored knight in full gothic plate, closed visor, huge warhammer",
    "arqueiro-da-torre": "a tower archer on a battlement, longbow drawn, arrow nocked, quilted armor",
    "carcereiro": "a fat jailer with a hood, ring of keys and a barbed whip, leather apron stained dark",
    "engenheiro-de-cerco": "a siege engineer with goggles, burn scars, a firepot bomb in hand and tools on the belt",
    "capitao-da-guarnicao": "a garrison captain in polished plate and red cape, bastard sword, veteran officer",
    "assassino-da-corte": "a court assassin dressed as a noble servant, hidden stiletto, porcelain-white mask",
    "guarda-real": "a royal guard in gilded plate, tall plumed helmet, ceremonial but deadly partisan",
    "inquisidor": "a church inquisitor in black and red robes, wide hat, torch and a heavy book of law, fanatic eyes",
    "cultista-do-sol-velado": "a cultist of a veiled sun, robe with an eclipsed-sun symbol, face hidden by a cloth veil, ritual dagger",
    "espadachim-mascarado": "a masked swordsman with a long coat and a rapier, black lacquered mask, elegant fencing stance",
    "nobre-duelista": "a noble duelist in rich velvet doublet and a jeweled sword, contemptuous expression",
    "velado-menor": "a lesser demon, gaunt grey humanoid with a face hidden by stretched skin like a veil, too many teeth, long claws",
    "cao-de-carne": "a skinless flesh-hound demon, exposed muscle, multiple eyes, bone spikes along the spine",
    "abominacao": "a towering abomination made of fused bodies, many arms, mouths on the torso, grotesque body horror",
    "cavaleiro-oco": "a hollow knight, empty ancient armor animated by black smoke, glowing red eyes inside the visor, rusted greatsword",
    "coro-de-ossos": "a choir of bones, a cluster of skeletal figures fused together singing, ribcages and skulls, pale ghost light",
    "arauto-do-veu": "a herald of the veil, tall thin demonic priest with an eyeless face and a torn veil, holding a black bell"
}
CHEFES = {
    "brogan-dente-podre": "a fat brutal raider chieftain with rotten teeth, bear-skin cloak, notched butcher axe, the village of Valmora burning behind him",
    "sargento-vorn": "a hard mercenary drill sergeant, shaved head with scars, chain mail and a crow-emblem cloak, wooden training sword and a real sword on the belt, tough but fair",
    "capitao-mao-vermelha": "a bandit captain whose right gauntlet is painted blood-red, crossbow, long coat, cruel smile",
    "castelao-de-pedravelha": "an aging castellan of a stone fortress, heavy old plate, a giant two-handed hammer, iron grey beard, castle gate behind",
    "sir-gareth-o-cao-negro": "a black knight with a hound-shaped helmet, black plate armor, a pack of war dogs at his feet, flail",
    "ulfrik-senhor-da-guerra": "a giant northern warlord, braided beard, horned helm, fur and iron, enormous greataxe, war banners",
    "sir-cedric-campeao-do-lirio": "a handsome tournament champion knight, white and silver plate with a lily emblem, lance and shield, golden hair, cold pride",
    "general-morvan": "an old cunning general in dark blue plate with a fur collar, map case, commanding cavalry behind him on a bridge",
    "torre-guardiao-da-muralha": "a colossal man nicknamed 'the Tower', twice the size of a man, full siege armor, a battering-ram-like hammer",
    "grao-mestre-aurel": "the grandmaster of a dark knightly order, black plate with a black lily emblem, long greatsword, ascetic scarred face",
    "mestre-das-sombras": "a spymaster in layered black silks, many hidden blades, half-face mask, shadows bending around him",
    "inquisidor-malec": "a high inquisitor in crimson robes and iron mitre, burning censer, a staff with hooked blade, zealot",
    "vorn-o-renegado": "the former drill sergeant now a traitor, older, half his face burned, corrupted armor with a cracked crow emblem, sword glowing faintly red",
    "o-primeiro-velado": "the first demon of the eclipse, enormous elegant horror, a body of dark silk-like flesh, a face hidden by a living veil, huge black wings, an eclipsed sun behind",
    "bispo-serafim-arauto-do-veu": "a corrupted bishop fused with demonic flesh, six wing-like arms, golden mitre cracked, standing in a sunken flooded cathedral"
}
CENAS = {
    "login": "a burning medieval village at night under a huge dark eclipse ring in a blood-red sky, a lone mercenary silhouette on a hill (small, in the distance), crows",
    "valmora": "Valmora valley: burned village ruins, smoking timber houses, a broken windmill, fields of ash at dusk",
    "estrada": "the Salt Road: a muddy road through a dark pine forest at night, a gallows tree with crows, torches of a distant caravan",
    "marcha": "Iron March: a vast war camp and battlefield, tents, banners, siege towers, cavalry charge in the far distance, overcast sky",
    "corvo-alto": "Corvo-Alto fortress: a massive grey fortress on a cliff during a siege, catapults, fires on the walls, storm clouds",
    "aurelia": "the Court of Aurelia: a gothic royal capital with cathedral spires, golden light inside, dark intrigue mood, rain on marble streets",
    "terras-veladas": "the Veiled Lands: a nightmarish landscape after the eclipse, twisted black trees, flesh-like ground, a dead red sun hidden behind a veil, impossible spires",
    "trabalho": "a mercenary camp at night: campfire, men sharpening blades, a gravedigger in the background, tired and grim mood",
    "roteiro": "a war table in a tent: battle map with carved wooden pieces, candles, daggers stuck in the table",
    "duelos": "a muddy duel ring surrounded by spectators with torches in a rain-soaked village square",
    "arena": "a blood-stained gladiator arena of old stone, crowd in shadow, sand, chains, two banners",
    "ranking": "a hall of fame: a wall of shields, trophies, broken swords and skulls of famous foes, candlelight",
    "ferreiro": "a blacksmith forge, glowing anvil, sparks, weapons and armor hanging on the walls",
    "mercado": "a black market in a candlelit crypt, merchants in hoods, cages, strange relics, red velvet",
    "cronica": "an old chronicler's desk with a huge open book, quill, wax seal, a window showing a distant burning castle"
}
ITENS = {
    "espada-bastarda": "a bastard sword with leather grip",
    "machado-de-guerra": "a war axe",
    "montante": "a huge two-handed greatsword",
    "maca-cravejada": "a spiked mace",
    "falcione": "a falchion",
    "mangual": "a flail with spiked ball and chain",
    "arco-longo": "a yew longbow",
    "besta-pesada": "a heavy crossbow",
    "cajado-de-freixo": "an ash-wood staff with an ember at the tip",
    "adagas-gemeas": "a pair of crossed curved daggers",
    "lanca-de-cavalaria": "a cavalry lance with a small pennant",
    "elmo-de-balde": "a bucket-shaped great helm",
    "capuz-de-malha": "a chainmail coif",
    "elmo-fechado": "a closed visored helmet",
    "mascara-de-ferro": "an iron face mask",
    "gibao-acolchoado": "a quilted gambeson",
    "cota-de-malha": "a chainmail shirt",
    "couraca-amassada": "a dented steel breastplate",
    "armadura-de-placas": "a full plate cuirass with pauldrons",
    "manoplas": "steel gauntlets",
    "luvas-de-couro-cru": "rawhide gloves",
    "bracadeiras": "leather bracers with metal studs",
    "botas-de-marcha": "worn marching boots",
    "grevas": "steel greaves",
    "sapatos-de-ferro": "iron sabatons",
    "relicario": "a small golden reliquary pendant",
    "dente-de-lobo": "a wolf-fang necklace",
    "rosario-partido": "a broken rosary",
    "olho-de-vidro": "a glass eye pendant on a chain",
    "anel-de-sinete": "a signet ring",
    "aro-de-osso": "a ring carved from bone",
    "anel-do-juramento": "a blackened ring with a red glowing rune",
    "elo-de-corrente": "a ring made of a chain link",
    "arma": "a rusty short sword, simple and worn",
    "elmo": "a simple iron helmet, simple and worn",
    "armadura": "a torn leather jerkin, simple and worn",
    "luvas": "leather gloves, simple and worn",
    "botas": "leather boots, simple and worn",
    "amuleto": "a simple amulet, simple and worn",
    "anel": "an iron ring, simple and worn"
}

ANIMAIS = {"lobo-cinzento", "cao-de-guerra-solto", "urso-das-escarpas"}
DEMONIOS = {slug(i) for r in D.REGIOES if r.get("eclipse") for i in r["inimigos"]}


def bloco(arq, tipo, desc, extra=""):
    return f"**`{arq}`**\n```\n{ESTILO}\n\n{tipo}\nSubject: {desc}.{extra}\n```\n"


def variacoes(s):
    if s in ANIMAIS:
        return [("2", "Same species and role, but different fur/hide color, different scars and a different pose.")]
    if s in DEMONIOS:
        return [("2", "Same kind of creature, but a different mutation, different color of flesh and glow, different pose.")]
    return [("2", "Same enemy type and role, but a different person: different face, age and build, different armor colors and details."),
            ("3", "Same enemy type and role, but another different person: different face, gender or ethnicity, different gear details and colors.")]


def gerar():
    assert set(CLASSES) == set(D.CLASSES)
    assert set(INIMIGOS) == {slug(i) for r in D.REGIOES for i in r["inimigos"]}
    assert set(CHEFES) == {slug(c["chefe"]) for c in D.CAPITULOS}
    assert set(ITENS) >= {slug(b) for s in D.SLOTS.values() for b in s["bases"]}
    A = D.APARENCIA
    L = [f"""# Prompts de arte para o Gemini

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
{ESTILO}
```

---

## 1. Retratos do jogador (galeria)

O jogador escolhe uma **pessoa** da galeria. Cada pessoa tem um retrato de **recruta** e **3 estágios** para cada classe (guerreiro, arqueiro, mago, assassino), liberados nos níveis {", ".join(map(str, D.ESTAGIOS_RETRATO))}.
A evolução é **pé no chão**: de novato a veterano e depois a capitão. Nada de armadura dourada ou mágica, porque o jogo vai crescer com novos estágios depois.

Nomes dos arquivos (pasta `web/img/retratos/`):
- `<pessoa>-recruta.png`
- `<pessoa>-<classe>-<estágio>.png`, ex.: `viuva-guerreiro-2.png`

Pessoas cadastradas no jogo: {", ".join(f"`{k}` ({r['nome']}{', premium' if r['preco'] else ''})" for k, r in D.RETRATOS.items())}.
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
""" + "".join(f"| `<pessoa>-{arq}.png` | {cl} | {st} | {roupa} |\n" for arq, cl, st, roupa in ROUPAS_ESTAGIO) + """
"""]

    L.append("\n---\n\n## 2. Inimigos comuns (`img/inimigos/`)\n\n")
    L.append("Até o nível 100 os inimigos são **humanos e feras** (guerra, mercenários, cavalaria). Só as Terras Veladas têm demônios.\n\n")
    L.append("**Variações:** o arquivo principal é `<nome>.png`. Você pode criar `<nome>-2.png` e `<nome>-3.png`, e o jogo sorteia uma por missão. "
             "Para fazer a variação, **anexe a imagem principal** e use a linha de variação. Humanos têm 3 variações; feras e demônios têm 2.\n\n")
    for r in D.REGIOES:
        L.append(f"### {r['nome']} (nível {r['nivel']}+)\n\n")
        for i in r["inimigos"]:
            s = slug(i)
            L.append(bloco(f"inimigos/{s}.png", INI, INIMIGOS[s]))
            for n, txt in variacoes(s):
                L.append(f"*Variação* **`inimigos/{s}-{n}.png`**: anexe `{s}.png` e peça:\n```\nUse the attached image as reference for style and enemy type. Create a new variant: {txt} Same framing and art style. No text.\n```\n")
    L.append("\n---\n\n## 3. Chefes dos capítulos (`img/chefes/`)\n\nOs chefes são únicos, sem variação.\n\n")
    for c in D.CAPITULOS:
        L.append(f"### {c['ato']} · Cap. \"{c['titulo']}\" (nível {c['nivel']})\n\n")
        L.append(bloco(f"chefes/{slug(c['chefe'])}.png", CHE, CHEFES[slug(c["chefe"])]))
    L.append("\n---\n\n## 4. Cenários (`img/cenas/`)\n\nOs cenários aparecem como banner no topo de cada tela, com o texto por cima do lado esquerdo.\n\n")
    for k, desc in CENAS.items():
        L.append(bloco(f"cenas/{k}.png", CEN, desc))
    L.append("\n---\n\n## 5. Itens (`img/itens/`)\n\nUm ícone fixo por tipo de item; a raridade já aparece pela cor da borda no jogo. "
             "Os ícones genéricos por slot (`arma.png`, `elmo.png`…) servem para itens sem ícone próprio.\n\n"
             "Para economizar, peça vários de uma vez: *\"Create a sprite sheet of 4 separate item icons in a 2x2 grid, each on flat black background: …\"*. Depois recorte cada um.\n\n")
    for k, desc in ITENS.items():
        L.append(bloco(f"itens/{k}.png", ITE, desc))
    destino = os.path.join(os.path.dirname(__file__), "PROMPTS_GEMINI.md")
    with open(destino, "w", encoding="utf-8") as f:
        f.write("".join(L))
    return destino


if __name__ == "__main__":
    print("gerado:", gerar())
