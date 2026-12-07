"""Arena ao vivo (PvP online) via WebSocket.

Cada round os dois lutadores escolhem ao mesmo tempo:
  - onde ATACAR (cabeça, tronco, pernas)
  - onde DEFENDER (cabeça, tronco, pernas)
  - opcionalmente um item (poção, fumaça, óleo)
Acertar a zona que o outro defende = golpe bloqueado e contra-ataque fortalecido para quem bloqueou.
Se ninguém entrar na fila em alguns segundos, entra um bot (marcado como bot).
"""
import asyncio
import random

from . import db
from . import dados as D
from . import regras as R

ZONAS = {
    "cabeca": {"nome": "Cabeça", "mult": 1.35, "acerto": -0.10},
    "tronco": {"nome": "Tronco", "mult": 1.0, "acerto": 0.0},
    "pernas": {"nome": "Pernas", "mult": 0.8, "acerto": 0.05},
}
PRAZO_ROUND = 15
ESPERA_FILA = 8
MAX_ROUNDS = 20
MAX_ITENS = 3


class Lutador:
    def __init__(self, st, itens, conta_id=None, ws=None):
        self.st = st
        self.hp = st["max_hp"]
        self.itens = dict(itens)
        self.usados = {k: 0 for k in itens}
        self.conta_id = conta_id
        self.ws = ws
        self.contra = False
        self.lento = 0
        self.historico_atk = {z: 0 for z in ZONAS}  # usado pelo bot para "ler" o adversário

    @property
    def bot(self):
        return self.conta_id is None

    def pode_usar(self, item):
        return item and self.itens.get(item, 0) > 0 and sum(self.usados.values()) < MAX_ITENS


def jogada_valida(j, f):
    atk = j.get("atk") if j.get("atk") in ZONAS else random.choice(list(ZONAS))
    df = j.get("def") if j.get("def") in ZONAS else random.choice(list(ZONAS))
    item = j.get("item") if f.pode_usar(j.get("item")) else None
    return {"atk": atk, "def": df, "item": item}


def jogada_bot(eu, outro):
    # Defende a zona que o humano mais ataca (55%), senão aleatório.
    hist = outro.historico_atk
    if sum(hist.values()) and random.random() < 0.55:
        df = max(hist, key=hist.get)
    else:
        df = random.choice(list(ZONAS))
    atk = random.choices(list(ZONAS), weights=[3, 4, 3])[0]
    item = None
    if eu.hp < eu.st["max_hp"] * 0.35 and eu.pode_usar("pocao"):
        item = "pocao"
    elif random.random() < 0.15 and eu.pode_usar("oleo"):
        item = "oleo"
    elif random.random() < 0.10 and eu.pode_usar("fumaca"):
        item = "fumaca"
    return {"atk": atk, "def": df, "item": item}


def golpe(x, y, jx, jy):
    z = ZONAS[jx["atk"]]
    ev = {"zona": jx["atk"], "dano": 0}
    if jy["item"] == "fumaca" and random.random() < 0.6:
        ev["evento"] = "sumiu na fumaça"
        return ev
    esq = R.chance_esquiva(x.st, y.st) - z["acerto"]
    if y.lento > 0:
        esq /= 2
    if random.random() < max(0.02, esq):
        ev["evento"] = "esquivou"
        return ev
    dano = random.uniform(*x.st["dano"]) * z["mult"] * (1.3 if x.contra else 1) * (1 - R.reducao_armadura(y.st))
    if jx["item"] == "oleo":
        dano *= 1.5
    if jy["def"] == jx["atk"]:
        dano *= 0.5 if jx["item"] == "oleo" else 0.2
        ev["bloqueado"] = True
    if random.random() < R.chance_critico(x.st):
        dano *= 1.5
        ev["crit"] = True
    ev["dano"] = max(1, round(dano))
    if jx["atk"] == "pernas" and not ev.get("bloqueado"):
        ev["lento"] = True
    return ev


def resolver_round(a, b, ja, jb):
    for f, j in ((a, ja), (b, jb)):
        if j["item"]:
            f.itens[j["item"]] -= 1
            f.usados[j["item"]] += 1
    a.historico_atk[ja["atk"]] += 1
    b.historico_atk[jb["atk"]] += 1
    ga, gb = golpe(a, b, ja, jb), golpe(b, a, jb, ja)
    b.hp -= ga["dano"]
    a.hp -= gb["dano"]
    curas = {}
    for lado, f, j in (("a", a, ja), ("b", b, jb)):
        f.lento = max(0, f.lento - 1)
        if j["item"] == "pocao" and f.hp > 0:
            c = min(f.st["max_hp"] - f.hp, round(f.st["max_hp"] * 0.3))
            f.hp += c
            curas[lado] = c
    if ga.get("lento"):
        b.lento = 2
    if gb.get("lento"):
        a.lento = 2
    a.contra = bool(gb.get("bloqueado"))
    b.contra = bool(ga.get("bloqueado"))
    return {"jogada_a": ja, "jogada_b": jb, "golpe_a": ga, "golpe_b": gb, "curas": curas,
            "hp_a": max(0, a.hp), "hp_b": max(0, b.hp)}


class Sala:
    def __init__(self, a, b):
        self.a, self.b = a, b
        self.jogadas = {}
        self.evento = asyncio.Event()
        self.round = 0
        self.fim = False

    def lado_de(self, ws):
        return "a" if self.a.ws is ws else "b"

    async def enviar(self, f, msg):
        if f.ws is None:
            return
        try:
            await f.ws.send_json(msg)
        except Exception:
            pass

    def visao(self, eu, outro):
        return {
            "eu": {"nome": eu.st["nome"], "nivel": eu.st["nivel"], "hp": max(0, eu.hp), "max_hp": eu.st["max_hp"],
                   "itens": eu.itens, "itens_restantes": MAX_ITENS - sum(eu.usados.values()), "contra": eu.contra,
                   "lento": eu.lento},
            "oponente": {"nome": outro.st["nome"], "nivel": outro.st["nivel"], "hp": max(0, outro.hp),
                         "max_hp": outro.st["max_hp"], "bot": outro.bot, "classe": outro.st.get("classe"),
                         "aparencia": outro.st.get("aparencia"),
                         "contra": outro.contra, "lento": outro.lento},
        }

    def receber(self, ws, jogada):
        lado = self.lado_de(ws)
        f = self.a if lado == "a" else self.b
        if lado not in self.jogadas:
            self.jogadas[lado] = jogada_valida(jogada, f)
        humanos = [x for x, l in ((self.a, "a"), (self.b, "b")) if not l in self.jogadas and not x.bot]
        if not humanos:
            self.evento.set()

    def desistir(self, ws):
        f = self.a if self.lado_de(ws) == "a" else self.b
        f.hp = 0
        f.ws = None
        self.evento.set()

    async def rodar(self):
        for eu, outro in ((self.a, self.b), (self.b, self.a)):
            await self.enviar(eu, {"tipo": "inicio", **self.visao(eu, outro), "prazo": PRAZO_ROUND,
                                   "zonas": {k: v["nome"] for k, v in ZONAS.items()}})
        while not self.fim:
            self.round += 1
            self.jogadas = {}
            self.evento = asyncio.Event()
            for f in (self.a, self.b):
                await self.enviar(f, {"tipo": "round", "n": self.round, "prazo": PRAZO_ROUND})
            if self.a.bot:
                self.jogadas["a"] = jogada_bot(self.a, self.b)
            if self.b.bot:
                self.jogadas["b"] = jogada_bot(self.b, self.a)
            if self.a.hp > 0 and self.b.hp > 0:
                try:
                    await asyncio.wait_for(self.evento.wait(), PRAZO_ROUND + 1)
                except asyncio.TimeoutError:
                    pass
            if self.a.hp <= 0 or self.b.hp <= 0:  # alguém desistiu/caiu
                break
            ja = self.jogadas.get("a") or jogada_valida({}, self.a)
            jb = self.jogadas.get("b") or jogada_valida({}, self.b)
            res = resolver_round(self.a, self.b, ja, jb)
            for eu, outro, lado in ((self.a, self.b, "a"), (self.b, self.a, "b")):
                o = "b" if lado == "a" else "a"
                await self.enviar(eu, {
                    "tipo": "resultado", "n": self.round,
                    "minha": res[f"jogada_{lado}"], "dele": res[f"jogada_{o}"],
                    "meu_golpe": res[f"golpe_{lado}"], "golpe_dele": res[f"golpe_{o}"],
                    "minha_cura": res["curas"].get(lado, 0), "cura_dele": res["curas"].get(o, 0),
                    **self.visao(eu, outro),
                })
            if self.a.hp <= 0 or self.b.hp <= 0 or self.round >= MAX_ROUNDS:
                self.fim = True
        await self.encerrar()

    async def encerrar(self):
        a, b = self.a, self.b
        if a.hp <= 0 and b.hp <= 0:
            venceu_a = a.st["agi"] >= b.st["agi"]
        elif a.hp <= 0 or b.hp <= 0:
            venceu_a = b.hp <= 0
        else:
            venceu_a = a.hp / a.st["max_hp"] >= b.hp / b.st["max_hp"]
        for f, venceu, outro in ((a, venceu_a, b), (b, not venceu_a, a)):
            if f.bot:
                continue
            recompensa = aplicar_recompensa(f, venceu, outro)
            await self.enviar(f, {"tipo": "fim", "venceu": venceu, **recompensa})
            if f.ws:
                try:
                    await f.ws.close()
                except Exception:
                    pass


def aplicar_recompensa(f, venceu, outro):
    with db.TRAVA:
        p = db.carregar(f.conta_id)
        for k, n in f.usados.items():
            p["consumiveis"][k] = max(0, p["consumiveis"].get(k, 0) - n)
        if venceu:
            honra = 15 + max(0, outro.st["nivel"] - p["nivel"]) * 3 + (0 if outro.bot else 5)
            ouro = R.ganhar_ouro(p, 25 * p["nivel"])
            p["stats"]["arena_v"] += 1
        else:
            honra = -min(p["honra"], 6)
            ouro = 0
            p["stats"]["arena_d"] += 1
        p["honra"] += honra
        quem = outro.st["nome"] + (" (bot)" if outro.bot else "")
        R.relatorio(p, "arena", f"Arena contra {quem}: " + ("vitória" if venceu else "derrota")
                    + f" ({honra:+d} honra" + (f", +{ouro} ouro)." if ouro else ")."), venceu)
        db.salvar(f.conta_id, p)
    return {"honra": honra, "ouro": ouro}


class Arena:
    """Fila de espera + salas ativas."""

    def __init__(self):
        self.fila = []  # [(lutador, futuro_sala)]
        self.salas = {}  # ws -> Sala

    def online(self):
        return len(self.fila) + 2 * len({id(s) for s in self.salas.values()})

    async def entrar(self, conta_id, ws):
        p = db.carregar(conta_id)
        eu = Lutador(R.stats_combate(p), p["consumiveis"], conta_id, ws)
        # alguém já esperando (e não sou eu mesmo em outra aba)?
        for i, (outro, fut) in enumerate(self.fila):
            if outro.conta_id != conta_id:
                self.fila.pop(i)
                sala = Sala(outro, eu)
                fut.set_result(sala)
                self.salas[ws] = sala
                self.salas[outro.ws] = sala
                return sala, True
        fut = asyncio.get_event_loop().create_future()
        self.fila.append((eu, fut))
        await ws.send_json({"tipo": "fila", "espera": ESPERA_FILA})
        try:
            sala = await asyncio.wait_for(asyncio.shield(fut), ESPERA_FILA)
            return sala, False
        except asyncio.TimeoutError:
            if fut.done():
                return fut.result(), False
            self.fila = [x for x in self.fila if x[1] is not fut]
            fut.cancel()
            bot_p = R.gerar_oponente(p["nivel"])
            bot = Lutador(R.stats_combate(bot_p), {"pocao": 1, "fumaca": 1, "oleo": 1})
            sala = Sala(eu, bot)
            self.salas[ws] = sala
            return sala, True

    def sair(self, ws):
        self.fila = [x for x in self.fila if x[0].ws is not ws]
        sala = self.salas.pop(ws, None)
        if sala and not sala.fim:
            sala.desistir(ws)


ARENA = Arena()
