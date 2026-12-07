"""Regras do jogo. O servidor é a autoridade: o cliente só pede ações.

O estado de cada jogador é um dict (salvo como JSON no SQLite).
Toda função que muda estado recebe esse dict, valida e altera.
"""
import math
import os
import random
import time
import uuid

from . import dados as D

# Escala de tempo: 1 = tempo real (1 min = 1 min). 60 = modo teste (1 min de jogo = 1 s).
ESCALA = float(os.environ.get("JC_ESCALA", "60"))
MAX_ROUNDS = 12


class ErroJogo(Exception):
    """Ação inválida: a mensagem vai direto para o jogador."""


def agora():
    return time.time()


def minutos(m):
    """Duração em segundos reais de `m` minutos de jogo."""
    return m * 60 / ESCALA


def clamp(v, a, b):
    return max(a, min(b, v))


def novo_id():
    return uuid.uuid4().hex[:10]


def escolha_ponderada(lista, chave="peso"):
    total = sum(x[chave] for x in lista)
    r = random.random() * total
    for x in lista:
        r -= x[chave]
        if r < 0:
            return x
    return lista[-1]


# ---------------------------------------------------------------- progressão

def xp_para_proximo(nivel):
    # Curva longa: chegar ao 100 (o Eclipse) leva meses de jogo, não dias.
    return int(60 * nivel ** 1.4)


def custo_treino(valor):
    """Custo em ouro para subir um atributo que está em `valor` (cresce rápido, como no Tanoth)."""
    return int(5 + valor ** 1.9)


def pacto_ativo(p):
    return p["premium"]["pacto_ate"] > agora()


def ganhar_xp(p, xp):
    if pacto_ativo(p):
        xp = int(xp * 1.25)
    p["xp"] += xp
    subiu = 0
    while p["xp"] >= xp_para_proximo(p["nivel"]):
        p["xp"] -= xp_para_proximo(p["nivel"])
        p["nivel"] += 1
        subiu += 1
        if p["nivel"] == D.NIVEL_CLASSE:
            relatorio(p, "nivel", "Nível 10: você já pode escolher uma classe na tela do Personagem.", True)
        if p["nivel"] == D.NIVEL_ESPECIALIZACAO:
            relatorio(p, "nivel", "Nível 30: você já pode escolher uma especialização.", True)
    if subiu:
        relatorio(p, "nivel", f"Você alcançou o nível {p['nivel']}.", True)
    return xp, subiu


def ganhar_ouro(p, ouro):
    if pacto_ativo(p):
        ouro = int(ouro * 1.25)
    p["ouro"] += ouro
    return ouro


def relatorio(p, tipo, texto, vitoria=None, luta=None):
    p["relatorios"].insert(0, {"ts": agora(), "tipo": tipo, "texto": texto, "vitoria": vitoria, "luta": luta})
    del p["relatorios"][40:]


# ---------------------------------------------------------------- classes

def caminho(classe):
    """Recruta -> classe -> especialização, do topo até `classe`."""
    c, lista = classe, []
    while c:
        lista.insert(0, c)
        c = D.CLASSES[c]["pai"]
    return lista


def acoes_liberadas(classe, despertado=False):
    acoes = []
    for c in caminho(classe):
        acoes += D.CLASSES[c]["acoes"]
    if despertado:
        acoes.append("marca")
    return acoes


PASSIVAS_SOMAM = {"crit", "esquiva", "dreno", "veneno"}  # as demais multiplicam


def passivas(classe):
    pas = {}
    for c in caminho(classe):
        for k, v in D.CLASSES[c]["passivas"].items():
            if k in PASSIVAS_SOMAM:
                pas[k] = pas.get(k, 0) + v
            elif k == "crit_mult":
                pas[k] = max(pas.get(k, 1.5), v)
            else:
                pas[k] = pas.get(k, 1) * v
    return pas


def evolucoes_possiveis(p):
    return [cid for cid, c in D.CLASSES.items() if c["pai"] == p["classe"]]


def evoluir(p, classe):
    if classe not in D.CLASSES or D.CLASSES[classe]["pai"] != p["classe"]:
        raise ErroJogo("Esse caminho não está disponível para você.")
    c = D.CLASSES[classe]
    if p["nivel"] < c["nivel"]:
        raise ErroJogo(f"Requer nível {c['nivel']}.")
    for k, v in c["bonus"].items():
        p["attr"][k] += v
    p["classe"] = classe
    p["roteiro"] = list(c["roteiro"])
    relatorio(p, "nivel", f"Você agora é {c['nome']}. Seu roteiro foi trocado pelo sugerido da classe.", True)
    return {"classe": classe}


# ---------------------------------------------------------------- itens

def gerar_item(nivel, slot=None, raridade=None, min_raridade=0):
    slot = slot or random.choice(list(D.SLOTS))
    if raridade is None:
        opcoes = D.RARIDADES[min_raridade:]
        raridade = escolha_ponderada(opcoes)["id"]
    rar = next(r for r in D.RARIDADES if r["id"] == raridade)
    info = D.SLOTS[slot]
    nivel = max(1, nivel + random.randint(-1, 1))
    m = rar["mult"] * random.uniform(0.9, 1.1)
    base = random.choice(info["bases"])
    item = {
        "id": novo_id(), "slot": slot, "raridade": raridade, "nivel": nivel, "base": base,
        "nome": base + random.choice(D.SUFIXOS[raridade]),
        "bonus": {},
    }
    if slot == "arma":
        mn = (2 + nivel * 1.4) * m
        item["dano"] = [round(mn), round(mn * 1.7)]
    if "armadura" in info:
        item["armadura"] = round((nivel * 2 + 4) * info["armadura"] * m)
    n_bonus = rar["bonus"] + (1 if slot in ("amuleto", "anel") else 0)
    for at in random.sample(list(D.ATRIBUTOS), min(4, n_bonus)):
        item["bonus"][at] = math.ceil(nivel * 0.5 * rar["mult"]) + 1
    if raridade == "amaldicoado":
        # Item amaldiçoado: muito forte, mas cobra um preço.
        ruim = random.choice([a for a in D.ATRIBUTOS if a not in item["bonus"]] or list(D.ATRIBUTOS))
        item["bonus"][ruim] = item["bonus"].get(ruim, 0) - (nivel + 2)
    item["valor"] = int((8 + nivel * 6) * rar["mult"] ** 1.6)
    return item


def item_inicial():
    arma = {"id": novo_id(), "slot": "arma", "raridade": "comum", "nivel": 1, "base": "Espada Bastarda",
            "nome": "Espada Enferrujada", "dano": [3, 6], "bonus": {}, "valor": 5}
    roupa = {"id": novo_id(), "slot": "armadura", "raridade": "comum", "nivel": 1, "base": "Gibão Acolchoado",
             "nome": "Gibão Rasgado", "armadura": 6, "bonus": {}, "valor": 5}
    return arma, roupa


# ---------------------------------------------------------------- estado

VERSAO_ESTADO = 2


CAMPOS_APARENCIA = {"pele": "peles", "olhos": "olhos", "cabelo": "cabelos", "cor_cabelo": "cores_cabelo",
                    "barba": "barbas", "cicatriz": "cicatrizes"}
APARENCIA_PADRAO = {"sexo": "m", "pele": "oliva", "olhos": "castanho", "cabelo": "curto",
                    "cor_cabelo": "castanho", "barba": "rala", "cicatriz": "nenhuma"}
# formato antigo (sexo + rosto 1..3) -> camadas
ROSTOS_ANTIGOS = {
    ("m", 1): {"cabelo": "curto", "barba": "rala", "cicatriz": "olho"},
    ("m", 2): {"cabelo": "preso", "cor_cabelo": "ruivo", "barba": "cheia", "pele": "clara"},
    ("m", 3): {"cabelo": "coque", "cor_cabelo": "preto", "barba": "nenhuma", "pele": "morena"},
    ("f", 1): {"cabelo": "longo", "cor_cabelo": "preto", "pele": "clara", "olhos": "cinza", "cicatriz": "bochecha"},
    ("f", 2): {"cabelo": "coque", "cor_cabelo": "ruivo", "pele": "rosada", "cicatriz": "boca"},
    ("f", 3): {"cabelo": "tranca", "cor_cabelo": "branco", "pele": "morena", "olhos": "ambar"},
}


def validar_aparencia(a=None):
    a = dict(a or {})
    if "rosto" in a:  # save antigo
        a = {**ROSTOS_ANTIGOS.get((a.get("sexo", "m"), int(a.get("rosto") or 1)), {}), "sexo": a.get("sexo", "m")}
    ap = {k: a.get(k, v) for k, v in APARENCIA_PADRAO.items()}
    if ap["sexo"] not in D.APARENCIA["sexos"]:
        raise ErroJogo("Aparência inválida.")
    if "barba" not in a and ap["sexo"] == "f":
        ap["barba"] = "nenhuma"
    for campo, lista in CAMPOS_APARENCIA.items():
        if ap[campo] not in D.APARENCIA[lista]:
            raise ErroJogo("Aparência inválida.")
    if ap["sexo"] == "f" and ap["barba"] != "nenhuma":
        raise ErroJogo("Aparência inválida.")
    return ap


def aparencia_aleatoria():
    ap = {"sexo": random.choice(list(D.APARENCIA["sexos"]))}
    for campo, lista in CAMPOS_APARENCIA.items():
        ap[campo] = random.choice(list(D.APARENCIA[lista]))
    if ap["sexo"] == "f":
        ap["barba"] = "nenhuma"
    if ap["olhos"] == "carmesim" and random.random() < 0.7:
        ap["olhos"] = "castanho"
    return ap


def mudar_aparencia(p, nova):
    nova = validar_aparencia(nova)
    gratis = p.pop("aparencia_livre", False)
    custo = 0 if gratis or nova == p["aparencia"] else D.APARENCIA["custo"]
    if p["lagrimas"] < custo:
        if gratis:
            p["aparencia_livre"] = True
        raise ErroJogo("Lágrimas de Sangue insuficientes.")
    p["lagrimas"] -= custo
    p["aparencia"] = nova
    return {"custo": custo}


def novo_jogador(nome, classe=None, aparencia=None):
    c = D.CLASSES["recruta"]
    arma, roupa = item_inicial()
    p = {
        "versao": VERSAO_ESTADO,
        "nome": nome, "classe": "recruta", "despertado": False, "nivel": 1, "xp": 0,
        "aparencia": validar_aparencia(aparencia), "aparencia_livre": True,
        "ouro": 120, "lagrimas": 25, "honra": 0,
        "attr": dict(c["base"]),
        "equip": {s: None for s in D.SLOTS},
        "mochila": [], "mochila_max": 20,
        "consumiveis": {"pocao": 2, "fumaca": 1, "oleo": 1},
        "folego": 100, "folego_max": 100, "folego_ts": agora(),
        "roteiro": list(c["roteiro"]), "padrao": "ataque",
        "regra": {"ativa": True, "limite": 30, "acao": "defesa"},
        "missao": None, "ofertas": [], "trabalho": None,
        "capitulo": 0,
        "duelos": {"oponentes": [], "cooldown_ate": 0, "espionados": []},
        "loja": {"itens": [], "gerada_em": 0},
        "premium": {"pacto_ate": 0},
        "relatorios": [],
        "stats": {"missoes": 0, "duelos_v": 0, "duelos_d": 0, "arena_v": 0, "arena_d": 0, "defesas_v": 0, "defesas_d": 0},
        "ultimo_acesso": agora(),
    }
    p["equip"]["arma"] = arma
    p["equip"]["armadura"] = roupa
    p["ofertas"] = [gerar_oferta(p) for _ in range(3)]
    p["duelos"]["oponentes"] = [gerar_oponente(p["nivel"]) for _ in range(5)]
    relatorio(p, "historia", "Valmora queimou. Você sobreviveu com uma espada que não sabia usar.")
    return p


def migrar(p):
    """Atualiza saves antigos (protótipo v1 tinha classes Mercenário/Caçador/Herege)."""
    if p.get("versao", 1) >= VERSAO_ESTADO:
        return
    antiga = {"mercenario": "guerreiro", "cacador": "arqueiro", "herege": "mago"}.get(p.get("classe"))
    p["classe"] = antiga if antiga and p["nivel"] >= D.NIVEL_CLASSE else "recruta"
    p["despertado"] = False
    p["capitulo"] = 0
    p["roteiro"] = list(D.CLASSES[p["classe"]]["roteiro"])
    for o in p["duelos"]["oponentes"]:
        if o.get("classe") not in D.CLASSES:
            o["classe"] = "recruta"
    p["versao"] = VERSAO_ESTADO
    relatorio(p, "historia", "O mundo mudou: a história recomeça na Companhia do Corvo Cinzento.")


def atributos_totais(p):
    t = dict(p["attr"])
    for it in p["equip"].values():
        if it:
            for k, v in it["bonus"].items():
                t[k] += v
    return {k: max(1, v) for k, v in t.items()}


def stats_combate(p):
    """Converte um jogador (ou oponente gerado) em números de combate."""
    a = atributos_totais(p)
    arma = p["equip"].get("arma")
    dmin, dmax = arma["dano"] if arma else (1, 3)
    armadura = sum(it.get("armadura", 0) for it in p["equip"].values() if it)
    classe = p.get("classe") or "recruta"
    pas = passivas(classe)
    hp = (30 + a["vig"] * 6 + p["nivel"] * 6) * pas.get("hp", 1)
    return {
        "nome": p["nome"], "nivel": p["nivel"], "classe": classe, "aparencia": p.get("aparencia"),
        "max_hp": round(hp), "dano": [round(dmin + a["for"] * 0.6), round(dmax + a["for"] * 0.6)],
        "armadura": armadura, "pas": pas, "acoes": acoes_liberadas(classe, p.get("despertado", False)), **a,
    }


def atualizar(p):
    """Atualizações que dependem do tempo (chamar em toda requisição)."""
    migrar(p)
    p["aparencia"] = validar_aparencia(p.get("aparencia"))
    t = agora()
    passo = minutos(3)  # 1 de fôlego a cada 3 min de jogo
    if p["folego"] >= p["folego_max"]:
        p["folego_ts"] = t
    else:
        ganho = int((t - p["folego_ts"]) // passo)
        if ganho > 0:
            p["folego"] = min(p["folego_max"], p["folego"] + ganho)
            p["folego_ts"] += ganho * passo
    if t - p["loja"]["gerada_em"] > minutos(120) or not p["loja"]["itens"]:
        gerar_loja(p)
    defesas_offline(p)
    p["ultimo_acesso"] = t


# ---------------------------------------------------------------- combate automático

ACOES_BASICAS = {"ataque", "pesado", "defesa", "esquiva"}
# quanto a Defesa Absoluta deixa passar / chance da Esquiva evitar, por ação de quem ataca
PASSA_DEFESA = {"ataque": 0.15, "pesado": 0.6, "furia": 0.4, "marca": 0.5, "magia": 0.5, "disparo": 0.7, "furtivo": 0.3}
EVITA_ESQUIVA = {"ataque": 0.5, "pesado": 1.0, "furia": 0.35, "marca": 0.35, "disparo": 0.5, "furtivo": 0.7}


def _prep(st, roteiro, padrao="ataque", regra=None):
    f = dict(st)
    f.setdefault("pas", {})
    f.setdefault("acoes", list(D.ACOES))  # monstros: tudo liberado
    f.update(hp=st["max_hp"], roteiro=roteiro, padrao=padrao, regra=regra,
             curas=0, furia_usada=False, marca_usada=False, ultima=None, regra_usada=False, veneno=0)
    return f


def _escolher(f, r):
    acao = f["roteiro"][r - 1] if r <= len(f["roteiro"]) else f["padrao"]
    regra = f["regra"]
    if regra and regra.get("ativa") and not f["regra_usada"] and f["hp"] * 100 / f["max_hp"] < regra["limite"]:
        acao = regra["acao"]
        f["regra_usada"] = True
    if acao not in ACOES_BASICAS and acao not in f["acoes"]:
        acao = "ataque"  # ação ainda não liberada pela classe
    if acao == "furia" and (f["furia_usada"] or r < 3):
        acao = "ataque"
    if acao == "marca" and (f["marca_usada"] or r < 3):
        acao = "ataque"
    if acao == "cura" and f["curas"] >= 2:
        acao = "defesa"
    if acao == "furia":
        f["furia_usada"] = True
    if acao == "marca":
        f["marca_usada"] = True
    if acao == "cura":
        f["curas"] += 1
    f["ultima"] = acao
    return acao


def chance_esquiva(a, d):
    return clamp(0.05 + (d["agi"] - a["agi"]) * 0.02 + d.get("pas", {}).get("esquiva", 0), 0.03, 0.45)


def chance_critico(a):
    return clamp(0.04 + a["agi"] * 0.009 + a.get("pas", {}).get("crit", 0), 0.04, 0.55)


def reducao_armadura(d):
    return d["armadura"] / (d["armadura"] + 40 + d["nivel"] * 8)


def dano_magico(a, d):
    # resistência relativa: Vontade do alvo contra Vontade de quem conjura
    resist = 0.4 * d["von"] / (d["von"] + a["von"])
    return (2 + a["von"] * 1.0 + a["nivel"] * 1.0) * (1 - resist) * random.uniform(0.9, 1.1)


def _golpe(a, d, aa, da):
    """Dano que `a` causa em `d` no round, dadas as ações dos dois."""
    pa = a.get("pas", {})
    tipo, mult, garantido, nota = None, 1.0, False, None
    if aa == "ataque":
        tipo = "fis"
    elif aa == "pesado":
        tipo, mult = "fis", 1.7
    elif aa == "furia":
        tipo, mult = "fis", 2.3 * pa.get("furia", 1)
    elif aa == "marca":
        tipo, mult = "fis", 2.8
    elif aa == "disparo":
        tipo, mult = "fis", 1.4 * pa.get("disparo", 1)
    elif aa == "furtivo":
        tipo, mult = "fis", 1.8 * pa.get("furtivo", 1)
        if da in ("defesa", "esquiva"):
            mult = 1.0
    elif aa == "magia":
        tipo, mult = "mag", pa.get("mag", 1) * (0.7 if a.get("magia_seguida") else 1)
    elif aa == "defesa" and da in ("ataque", "furia", "marca"):
        tipo, mult, garantido, nota = "fis", 0.5, True, "revide"
    elif aa == "esquiva" and da == "pesado":
        tipo, mult, garantido, nota = "fis", 1.0, True, "contra-ataque"
    if not tipo:
        return {"dano": 0}
    if not garantido:
        if da == "defesa":
            passa = PASSA_DEFESA[aa]
            if aa in ("ataque", "furia", "marca"):
                passa *= d.get("pas", {}).get("defesa", 1)  # Paladino segura mais
            mult *= passa
            nota = "guarda quebrada" if aa == "pesado" else "atravessou a guarda" if aa == "disparo" else "bloqueado"
        if da == "esquiva" and tipo == "fis":
            if random.random() < EVITA_ESQUIVA[aa]:
                return {"dano": 0, "esquivou": True}
        if tipo == "fis" and random.random() < chance_esquiva(a, d):
            return {"dano": 0, "esquivou": True}
    if da in ("furia", "marca"):
        mult *= 1.25
    if tipo == "fis":
        dano = random.uniform(*a["dano"]) * mult * (1 - reducao_armadura(d)) * pa.get("fis", 1)
    else:
        dano = dano_magico(a, d) * mult
    chance = chance_critico(a) + (0.15 if aa == "furtivo" else 0)
    crit = tipo == "fis" and random.random() < chance
    if crit:
        dano *= pa.get("crit_mult", 1.5)
    res = {"dano": max(1, round(dano)), "crit": crit, "nota": nota}
    if tipo == "mag" and pa.get("dreno"):
        res["dreno"] = round(res["dano"] * pa["dreno"])
    if tipo == "fis" and pa.get("veneno"):
        res["veneno"] = True
    return res


def luta_automatica(sa, sb, roteiro_a, roteiro_b, padrao_a="ataque", padrao_b="ataque", regra_a=None, regra_b=None):
    A = _prep(sa, roteiro_a, padrao_a, regra_a)
    B = _prep(sb, roteiro_b, padrao_b, regra_b)
    rounds = []
    for r in range(1, MAX_ROUNDS + 1):
        A["magia_seguida"] = A["ultima"] == "magia"
        B["magia_seguida"] = B["ultima"] == "magia"
        aa, ba = _escolher(A, r), _escolher(B, r)
        ga, gb = _golpe(A, B, aa, ba), _golpe(B, A, ba, aa)
        B["hp"] -= ga["dano"]
        A["hp"] -= gb["dano"]
        extra = {"a": 0, "b": 0}  # cura + dreno
        veneno = {"a": 0, "b": 0}
        for f, outro, acao, g, lado in ((A, B, aa, ga, "a"), (B, A, ba, gb, "b")):
            if g.get("veneno"):
                outro["veneno"] = 3
                outro["veneno_dano"] = max(2, round(outro["max_hp"] * f["pas"]["veneno"]))
            if f["hp"] <= 0:
                continue
            c = 0
            if acao == "cura":
                c += round((f["max_hp"] * 0.15 + f["von"] * 0.8) * f["pas"].get("cura", 1))
            c += g.get("dreno", 0)
            c = min(f["max_hp"] - f["hp"], c)
            f["hp"] += c
            extra[lado] = c
        for f, lado in ((A, "a"), (B, "b")):
            if f["veneno"] > 0 and f["hp"] > 0:
                f["hp"] -= f["veneno_dano"]
                veneno[lado] = f["veneno_dano"]
                f["veneno"] -= 1
        rounds.append({"r": r, "acao_a": aa, "acao_b": ba, "golpe_a": ga, "golpe_b": gb,
                       "cura_a": extra["a"], "cura_b": extra["b"], "veneno_a": veneno["a"], "veneno_b": veneno["b"],
                       "hp_a": max(0, A["hp"]), "hp_b": max(0, B["hp"])})
        if A["hp"] <= 0 or B["hp"] <= 0:
            break
    if A["hp"] <= 0 and B["hp"] <= 0:
        venceu_a = A["agi"] >= B["agi"]
    elif B["hp"] <= 0:
        venceu_a = True
    elif A["hp"] <= 0:
        venceu_a = False
    else:  # tempo esgotado: vence quem tem mais % de vida
        venceu_a = A["hp"] / A["max_hp"] >= B["hp"] / B["max_hp"]
    resumo = lambda f: {"nome": f["nome"], "nivel": f["nivel"], "max_hp": f["max_hp"]}  # noqa: E731
    return {"a": resumo(A), "b": resumo(B), "rounds": rounds, "venceu_a": venceu_a}


def luta_jogador(p, st_inimigo, roteiro_inimigo):
    return luta_automatica(stats_combate(p), st_inimigo, p["roteiro"], roteiro_inimigo,
                           p["padrao"], "ataque", p["regra"])


# ---------------------------------------------------------------- inimigos

PADROES_HUMANO = [
    ["ataque", "ataque", "pesado", "ataque", "pesado", "ataque"],
    ["pesado", "ataque", "defesa", "pesado", "furia", "ataque"],
    ["ataque", "esquiva", "ataque", "esquiva", "furia", "ataque"],
    ["defesa", "ataque", "ataque", "pesado", "ataque", "furia"],
    ["disparo", "esquiva", "disparo", "ataque", "disparo", "ataque"],
]
PADROES_DEMONIO = [
    ["magia", "ataque", "magia", "ataque", "magia", "ataque"],
    ["pesado", "pesado", "furia", "ataque", "pesado", "ataque"],
    ["ataque", "magia", "pesado", "magia", "furia", "ataque"],
]


def gerar_monstro(nome, nivel, poder=1.0, demonio=False):
    attr = 3 + nivel * 1.45
    st = {
        "nome": nome, "nivel": nivel, "classe": "monstro",
        "for": round(attr), "agi": round(attr * random.uniform(0.7, 1.1)), "vig": round(attr),
        # humanos resistem pouco à magia; demônios, muito
        "von": round(attr * (random.uniform(0.9, 1.2) if demonio else random.uniform(0.35, 0.6))),
    }
    st["max_hp"] = round((30 + st["vig"] * 6 + nivel * 6) * 1.15 * poder)
    md = 1 + (poder - 1) / 2  # chefe: vida escala cheia, dano só metade
    st["dano"] = [round((3 + nivel * 2.4) * md), round((6 + nivel * 3.6) * md)]
    st["armadura"] = round(nivel * 3)
    return st, random.choice(PADROES_DEMONIO if demonio else PADROES_HUMANO)


def classe_para_nivel(nivel):
    if nivel < D.NIVEL_CLASSE:
        return "recruta"
    filhas = lambda pai: [c for c, x in D.CLASSES.items() if x["pai"] == pai]  # noqa: E731
    base = random.choice(filhas("recruta"))
    if nivel < D.NIVEL_ESPECIALIZACAO:
        return base
    return random.choice(filhas(base))


def gerar_oponente(nivel):
    """Um 'jogador' para os duelos offline (no protótipo, gerado pelo servidor)."""
    nivel = max(1, nivel + random.randint(-2, 2))
    classe = classe_para_nivel(nivel)
    attr = dict(D.CLASSES["recruta"]["base"])
    for c in caminho(classe):
        for k, v in D.CLASSES[c]["bonus"].items():
            attr[k] += v
    pesos = dict(attr)
    for _ in range((nivel - 1) * 4):
        k = random.choices(list(pesos), weights=list(pesos.values()))[0]
        attr[k] += 1
    equip = {s: None for s in D.SLOTS}
    for s in ["arma", "armadura"] + random.sample(["elmo", "luvas", "botas", "amuleto", "anel"], 2):
        equip[s] = gerar_item(nivel, s, min_raridade=0)
        equip[s]["nivel"] = nivel
    roteiro = list(D.CLASSES[classe]["roteiro"])
    if random.random() < 0.4:  # alguns jogadores bagunçam o roteiro
        liberadas = list(ACOES_BASICAS) + acoes_liberadas(classe)
        roteiro[random.randrange(6)] = random.choice(liberadas)
    if roteiro[:2].count("furia"):
        roteiro = [a if not (i < 2 and a == "furia") else "ataque" for i, a in enumerate(roteiro)]
    return {
        "id": novo_id(), "nome": random.choice(D.NOMES_JOGADORES), "nivel": nivel, "classe": classe,
        "aparencia": aparencia_aleatoria(), "attr": attr, "equip": equip, "roteiro": roteiro,
        "honra": max(0, nivel * 40 + random.randint(-60, 60)), "ouro": random.randint(50, 150) * nivel,
    }


# ---------------------------------------------------------------- missões

def regiao_do_nivel(p):
    reg = D.REGIOES[0]
    for r in D.REGIOES:
        if p["nivel"] >= r["nivel"] and (not r.get("eclipse") or p.get("despertado")):
            reg = r
    return reg


def gerar_oferta(p):
    n = p["nivel"]
    reg = regiao_do_nivel(p)
    inimigo = random.choice(reg["inimigos"])
    dur = random.randint(3, min(20, 8 + n // 4))
    return {
        "id": novo_id(), "regiao": reg["nome"], "regiao_id": reg["id"], "inimigo": inimigo,
        "demonio": bool(reg.get("eclipse")),
        "texto": random.choice(reg["textos"]).format(inimigo=inimigo),
        "nivel_inimigo": max(1, n + random.randint(-1, 1)),
        "duracao": dur, "folego": dur * 2,
        "ouro": round((8 + n * 6) * dur / 4 * random.uniform(0.8, 1.2)),
        "xp": round((10 + n * 5) * dur / 4),
        "chance_item": round(0.2 + dur * 0.02, 2),
    }


def ocupado(p):
    if p["missao"]:
        raise ErroJogo("Você já está em uma missão.")
    if p["trabalho"]:
        raise ErroJogo("Você está trabalhando. Termine ou cancele o trabalho primeiro.")


def gastar_folego(p, qtd):
    if p["folego"] < qtd:
        raise ErroJogo("Fôlego insuficiente. Descanse ou recarregue no Mercado Negro.")
    if p["folego"] >= p["folego_max"]:
        p["folego_ts"] = agora()
    p["folego"] -= qtd


def iniciar_missao(p, oferta_id):
    ocupado(p)
    of = next((o for o in p["ofertas"] if o["id"] == oferta_id), None)
    if not of:
        raise ErroJogo("Contrato não encontrado.")
    gastar_folego(p, of["folego"])
    p["missao"] = {**of, "inicio": agora(), "fim": agora() + minutos(of["duracao"])}


def guardar_item(p, item):
    """Coloca na mochila; se estiver cheia, vende automaticamente."""
    if len(p["mochila"]) >= p["mochila_max"]:
        p["ouro"] += item["valor"]
        return False
    p["mochila"].append(item)
    return True


def concluir_missao(p):
    m = p["missao"]
    if not m:
        raise ErroJogo("Nenhuma missão em andamento.")
    if agora() < m["fim"]:
        raise ErroJogo("A missão ainda não terminou.")
    st, rot = gerar_monstro(m["inimigo"], m["nivel_inimigo"], demonio=m.get("demonio", False))
    luta = luta_jogador(p, st, rot)
    res = {"luta": luta, "venceu": luta["venceu_a"], "ouro": 0, "xp": 0, "item": None}
    if luta["venceu_a"]:
        res["ouro"] = ganhar_ouro(p, m["ouro"])
        res["xp"], res["subiu"] = ganhar_xp(p, m["xp"])
        if random.random() < m["chance_item"]:
            res["item"] = gerar_item(p["nivel"])
            res["item_guardado"] = guardar_item(p, res["item"])
        p["stats"]["missoes"] += 1
        relatorio(p, "missao", f"Você matou o {m['inimigo']}: +{res['ouro']} ouro, +{res['xp']} XP"
                  + (f", e encontrou {res['item']['nome']}." if res["item"] else "."), True)
    else:
        res["xp"], res["subiu"] = ganhar_xp(p, m["xp"] // 5)
        relatorio(p, "missao", f"O {m['inimigo']} foi mais forte. Você fugiu sangrando.", False)
    p["missao"] = None
    p["ofertas"] = [gerar_oferta(p) for _ in range(3)]
    return res


def cancelar_missao(p):
    if not p["missao"]:
        raise ErroJogo("Nenhuma missão em andamento.")
    p["missao"] = None  # fôlego não volta


def lutar_capitulo(p):
    ocupado(p)
    if p["capitulo"] >= len(D.CAPITULOS):
        raise ErroJogo("Você chegou ao fim da história disponível. Mais capítulos em breve.")
    cap = D.CAPITULOS[p["capitulo"]]
    if p["nivel"] < cap["nivel"]:
        raise ErroJogo(f"Requer nível {cap['nivel']}.")
    gastar_folego(p, 20)
    st, rot = gerar_monstro(cap["chefe"], max(p["nivel"], cap["nivel"]), cap["poder"], demonio=cap["nivel"] >= D.NIVEL_ECLIPSE)
    luta = luta_jogador(p, st, rot)
    res = {"luta": luta, "venceu": luta["venceu_a"], "ouro": 0, "xp": 0, "item": None, "capitulo": cap}
    if luta["venceu_a"]:
        res["ouro"] = ganhar_ouro(p, 60 * cap["nivel"] + 80)
        res["xp"], res["subiu"] = ganhar_xp(p, 80 + 40 * cap["nivel"])
        res["item"] = gerar_item(p["nivel"], min_raridade=2)
        res["item_guardado"] = guardar_item(p, res["item"])
        p["capitulo"] += 1
        if cap.get("despertar"):
            p["despertado"] = True
            p["ofertas"] = [gerar_oferta(p) for _ in range(3)] if not p["missao"] else p["ofertas"]
        relatorio(p, "historia", f"Capítulo concluído: {cap['titulo']}. {cap['fim']}", True)
    else:
        relatorio(p, "historia", f"{cap['chefe']} derrotou você. A Marca ainda sangra.", False)
    return res


# ---------------------------------------------------------------- trabalho

def ouro_por_hora(p, trabalho_id):
    return round((12 + p["nivel"] * 6) * D.TRABALHOS[trabalho_id]["mult"])


def iniciar_trabalho(p, trabalho_id, horas):
    ocupado(p)
    if trabalho_id not in D.TRABALHOS:
        raise ErroJogo("Trabalho inválido.")
    if p["nivel"] < D.TRABALHOS[trabalho_id]["nivel"]:
        raise ErroJogo("Nível insuficiente para esse trabalho.")
    horas = int(horas)
    if not 1 <= horas <= 8:
        raise ErroJogo("Escolha de 1 a 8 horas.")
    p["trabalho"] = {"id": trabalho_id, "horas": horas, "inicio": agora(), "fim": agora() + minutos(60 * horas),
                     "ouro": ouro_por_hora(p, trabalho_id) * horas}


def concluir_trabalho(p):
    t = p["trabalho"]
    if not t:
        raise ErroJogo("Você não está trabalhando.")
    if agora() < t["fim"]:
        raise ErroJogo("O trabalho ainda não terminou.")
    ouro = ganhar_ouro(p, t["ouro"])
    p["trabalho"] = None
    relatorio(p, "trabalho", f"{D.TRABALHOS[t['id']]['nome']}: {t['horas']}h de suor, +{ouro} ouro.", True)
    return {"ouro": ouro}


def cancelar_trabalho(p):
    if not p["trabalho"]:
        raise ErroJogo("Você não está trabalhando.")
    p["trabalho"] = None  # sem pagamento


# ---------------------------------------------------------------- personagem

def treinar(p, atributo):
    if atributo not in D.ATRIBUTOS:
        raise ErroJogo("Atributo inválido.")
    custo = custo_treino(p["attr"][atributo])
    if p["ouro"] < custo:
        raise ErroJogo("Ouro insuficiente.")
    p["ouro"] -= custo
    p["attr"][atributo] += 1


def equipar(p, item_id):
    item = next((i for i in p["mochila"] if i["id"] == item_id), None)
    if not item:
        raise ErroJogo("Item não está na mochila.")
    if item["nivel"] > p["nivel"] + 2:
        raise ErroJogo(f"Requer nível {item['nivel'] - 2}.")
    p["mochila"].remove(item)
    antigo = p["equip"][item["slot"]]
    p["equip"][item["slot"]] = item
    if antigo:
        p["mochila"].append(antigo)


def desequipar(p, slot):
    if slot not in p["equip"] or not p["equip"][slot]:
        raise ErroJogo("Nada equipado aí.")
    if len(p["mochila"]) >= p["mochila_max"]:
        raise ErroJogo("Mochila cheia.")
    p["mochila"].append(p["equip"][slot])
    p["equip"][slot] = None


def vender(p, item_id):
    item = next((i for i in p["mochila"] if i["id"] == item_id), None)
    if not item:
        raise ErroJogo("Item não está na mochila.")
    p["mochila"].remove(item)
    p["ouro"] += item["valor"]
    return item["valor"]


def salvar_roteiro(p, roteiro, padrao, regra):
    if len(roteiro) != 6 or any(a not in D.ACOES for a in roteiro) or padrao not in D.ACOES:
        raise ErroJogo("Roteiro inválido.")
    liberadas = ACOES_BASICAS | set(acoes_liberadas(p["classe"], p.get("despertado")))
    for a in roteiro + [padrao, regra.get("acao")]:
        if a in D.ACOES and a not in liberadas:
            raise ErroJogo(f"{D.ACOES[a]['nome']} ainda não foi liberada para a sua classe.")
    for especial in ("furia", "marca"):
        if roteiro.count(especial) > 1:
            raise ErroJogo(f"{D.ACOES[especial]['nome']} só pode ser usada uma vez por luta.")
        if especial in roteiro[:2]:
            raise ErroJogo(f"{D.ACOES[especial]['nome']} só pode ser usada a partir do round 3.")
    limite = int(regra.get("limite", 30))
    if regra.get("acao") not in D.ACOES or not 10 <= limite <= 70:
        raise ErroJogo("Regra inválida.")
    p["roteiro"] = roteiro
    p["padrao"] = padrao
    p["regra"] = {"ativa": bool(regra.get("ativa")), "limite": limite, "acao": regra["acao"]}


# ---------------------------------------------------------------- ferreiro

def gerar_loja(p):
    itens = []
    for _ in range(6):
        it = gerar_item(p["nivel"], min_raridade=0)
        if it["raridade"] == "amaldicoado":
            it = gerar_item(p["nivel"], raridade="epico")
        it["preco"] = it["valor"] * 4
        itens.append(it)
    p["loja"] = {"itens": itens, "gerada_em": agora()}


def comprar_item(p, item_id):
    it = next((i for i in p["loja"]["itens"] if i["id"] == item_id), None)
    if not it:
        raise ErroJogo("Item esgotado.")
    if p["ouro"] < it["preco"]:
        raise ErroJogo("Ouro insuficiente.")
    if len(p["mochila"]) >= p["mochila_max"]:
        raise ErroJogo("Mochila cheia.")
    p["ouro"] -= it["preco"]
    p["loja"]["itens"].remove(it)
    it = dict(it)
    it.pop("preco")
    p["mochila"].append(it)


def preco_consumivel(p, cid):
    return D.CONSUMIVEIS[cid]["preco"] + p["nivel"] * 5


def comprar_consumivel(p, cid):
    if cid not in D.CONSUMIVEIS:
        raise ErroJogo("Item inválido.")
    preco = preco_consumivel(p, cid)
    if p["ouro"] < preco:
        raise ErroJogo("Ouro insuficiente.")
    p["ouro"] -= preco
    p["consumiveis"][cid] += 1


# ---------------------------------------------------------------- duelos offline

def cooldown_duelo(p):
    return minutos(5) * (0.5 if pacto_ativo(p) else 1)


def duelar(p, oponente_id):
    if agora() < p["duelos"]["cooldown_ate"]:
        raise ErroJogo("Você ainda está se recuperando do último duelo.")
    op = next((o for o in p["duelos"]["oponentes"] if o["id"] == oponente_id), None)
    if not op:
        raise ErroJogo("Oponente não encontrado.")
    luta = luta_jogador(p, stats_combate(op), op["roteiro"])
    res = {"luta": luta, "venceu": luta["venceu_a"], "ouro": 0, "honra": 0}
    if luta["venceu_a"]:
        res["ouro"] = ganhar_ouro(p, min(round(op["ouro"] * 0.08), 50 * p["nivel"]))
        res["honra"] = max(3, 10 + (op["nivel"] - p["nivel"]) * 3)
        p["stats"]["duelos_v"] += 1
    else:
        res["honra"] = -min(p["honra"], 5)
        p["stats"]["duelos_d"] += 1
    p["honra"] += res["honra"]
    relatorio(p, "duelo", f"Duelo contra {op['nome']}: " + ("vitória" if res["venceu"] else "derrota")
              + f" ({res['honra']:+d} honra" + (f", +{res['ouro']} ouro)." if res["ouro"] else ")."), res["venceu"])
    p["duelos"]["cooldown_ate"] = agora() + cooldown_duelo(p)
    idx = p["duelos"]["oponentes"].index(op)
    p["duelos"]["oponentes"][idx] = gerar_oponente(p["nivel"])
    if op["id"] in p["duelos"]["espionados"]:
        p["duelos"]["espionados"].remove(op["id"])
    return res


def espionar(p, oponente_id):
    op = next((o for o in p["duelos"]["oponentes"] if o["id"] == oponente_id), None)
    if not op:
        raise ErroJogo("Oponente não encontrado.")
    if oponente_id in p["duelos"]["espionados"]:
        return
    if p["lagrimas"] < 1:
        raise ErroJogo("Você precisa de 1 Lágrima de Sangue.")
    p["lagrimas"] -= 1
    p["duelos"]["espionados"].append(oponente_id)


def defesas_offline(p):
    """Enquanto você está fora, outros jogadores te atacam. Seu roteiro luta por você."""
    passou = agora() - p["ultimo_acesso"]
    janela = minutos(60)
    if passou < janela:
        return
    n = min(4, sum(1 for _ in range(int(passou // janela)) if random.random() < 0.35))
    for _ in range(n):
        op = gerar_oponente(p["nivel"])
        luta = luta_automatica(stats_combate(op), stats_combate(p), op["roteiro"], p["roteiro"],
                               "ataque", p["padrao"], None, p["regra"])
        if not luta["venceu_a"]:
            p["honra"] += 4
            p["stats"]["defesas_v"] += 1
            relatorio(p, "defesa", f"{op['nome']} (nv {op['nivel']}) te emboscou e seu roteiro venceu. +4 honra.", True)
        else:
            perda = min(p["ouro"], round(p["ouro"] * 0.05))
            p["ouro"] -= perda
            p["stats"]["defesas_d"] += 1
            relatorio(p, "defesa", f"{op['nome']} (nv {op['nivel']}) te emboscou e venceu. -{perda} ouro.", False)


# ---------------------------------------------------------------- Mercado Negro (premium)

def comprar_lagrimas(p, pacote_id):
    """PROTÓTIPO: sem gateway de pagamento. Na versão real isto só roda
    depois da confirmação do provedor (Pix/cartão via webhook)."""
    pac = next((x for x in D.PACOTES_LAGRIMAS if x["id"] == pacote_id), None)
    if not pac:
        raise ErroJogo("Pacote inválido.")
    p["lagrimas"] += pac["qtd"]
    return pac["qtd"]


def custo_acelerar(segundos_restantes):
    min_jogo = segundos_restantes * ESCALA / 60
    return max(1, math.ceil(min_jogo / 10))  # 1 lágrima a cada 10 min de jogo


def usar_premium(p, acao):
    if acao == "acelerar":
        alvo = p["missao"] or p["trabalho"]
        if not alvo:
            raise ErroJogo("Nada para acelerar.")
        custo = custo_acelerar(max(0, alvo["fim"] - agora()))
    elif acao in D.PREMIUM:
        custo = D.PREMIUM[acao]["custo"]
    else:
        raise ErroJogo("Ação inválida.")
    if p["lagrimas"] < custo:
        raise ErroJogo("Lágrimas de Sangue insuficientes.")
    res = {}
    if acao == "acelerar":
        alvo["fim"] = agora()
    elif acao == "folego":
        p["folego"] = p["folego_max"]
    elif acao == "ofertas":
        if p["missao"]:
            raise ErroJogo("Termine a missão atual primeiro.")
        p["ofertas"] = [gerar_oferta(p) for _ in range(3)]
    elif acao == "bau":
        if len(p["mochila"]) >= p["mochila_max"]:
            raise ErroJogo("Mochila cheia.")
        res["item"] = gerar_item(p["nivel"], min_raridade=2)
        p["mochila"].append(res["item"])
    elif acao == "pacto":
        p["premium"]["pacto_ate"] = max(agora(), p["premium"]["pacto_ate"]) + 30 * 86400
    elif acao == "mochila":
        p["mochila_max"] += 5
    elif acao == "duelo":
        p["duelos"]["cooldown_ate"] = 0
    elif acao == "loja":
        gerar_loja(p)
    p["lagrimas"] -= custo
    return res


# ---------------------------------------------------------------- visão para o cliente

def visao(p):
    """Estado enviado ao navegador (esconde o roteiro dos oponentes não espionados)."""
    v = dict(p)
    v["duelos"] = dict(p["duelos"])
    ops = []
    for o in p["duelos"]["oponentes"]:
        o = dict(o)
        if o["id"] not in p["duelos"]["espionados"]:
            o["roteiro"] = None
        o["stats"] = stats_combate(o)
        o.pop("equip")
        o.pop("attr")
        ops.append(o)
    v["duelos"]["oponentes"] = ops
    v["derivado"] = {
        "stats": stats_combate(p),
        "xp_proximo": xp_para_proximo(p["nivel"]),
        "custos_treino": {k: custo_treino(val) for k, val in p["attr"].items()},
        "precos_consumiveis": {c: preco_consumivel(p, c) for c in D.CONSUMIVEIS},
        "ouro_hora": {t: ouro_por_hora(p, t) for t in D.TRABALHOS},
        "capitulo": D.CAPITULOS[p["capitulo"]] if p["capitulo"] < len(D.CAPITULOS) else None,
        "caminho": caminho(p["classe"]),
        "evolucoes": evolucoes_possiveis(p),
        "acoes": list(dict.fromkeys(acoes_liberadas(p["classe"], p.get("despertado")))),
        "pacto": pacto_ativo(p),
        "folego_prox": p["folego_ts"] + minutos(3) if p["folego"] < p["folego_max"] else None,
        "custo_acelerar": custo_acelerar(max(0, (p["missao"] or p["trabalho"])["fim"] - agora()))
        if (p["missao"] or p["trabalho"]) else None,
    }
    v["agora"] = agora()
    return v
