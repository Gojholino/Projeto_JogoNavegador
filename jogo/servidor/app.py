"""Servidor HTTP + WebSocket do Juramento de Cinzas.

Rodar (na pasta jogo/):  uvicorn servidor.app:app --host 0.0.0.0 --port 8000
"""
import asyncio
import os
import re

from fastapi import FastAPI, Header, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from . import dados as D
from . import db
from . import regras as R
from .arena import ARENA, ZONAS

WEB = os.path.join(os.path.dirname(__file__), "..", "web")
app = FastAPI(title=D.NOME_JOGO)


@app.middleware("http")
async def sem_cache_velho(request, call_next):
    """Faz o navegador sempre conferir se o site mudou (evita ficar preso numa versão antiga)."""
    resposta = await call_next(request)
    if request.url.path == "/" or request.url.path.startswith("/static/"):
        resposta.headers["Cache-Control"] = "no-cache"
    return resposta


@app.exception_handler(R.ErroJogo)
async def erro_jogo(_, exc):
    return JSONResponse({"erro": str(exc)}, status_code=400)


# ---------------------------------------------------------------- contas

class Registro(BaseModel):
    usuario: str
    senha: str
    nome: str
    classe: str = "recruta"
    retrato: str = ""


class Login(BaseModel):
    usuario: str
    senha: str


@app.post("/api/registrar")
def registrar(r: Registro):
    usuario = r.usuario.strip().lower()
    nome = r.nome.strip()
    if not re.fullmatch(r"[a-z0-9_]{3,20}", usuario):
        raise R.ErroJogo("Usuário: 3 a 20 letras, números ou _.")
    if len(r.senha) < 6:
        raise R.ErroJogo("Senha: mínimo 6 caracteres.")
    if not 2 <= len(nome) <= 20:
        raise R.ErroJogo("Nome do personagem: 2 a 20 caracteres.")
    conta_id = db.criar_conta(usuario, r.senha, R.novo_jogador(nome, r.classe, r.retrato))
    if not conta_id:
        raise R.ErroJogo("Esse usuário já existe.")
    return {"token": db.criar_sessao(conta_id)}


@app.post("/api/entrar")
def entrar(l: Login):
    conta_id = db.verificar_login(l.usuario.strip().lower(), l.senha)
    if not conta_id:
        raise R.ErroJogo("Usuário ou senha incorretos.")
    return {"token": db.criar_sessao(conta_id)}


def conta(authorization):
    token = (authorization or "").removeprefix("Bearer ").strip()
    conta_id = db.conta_da_sessao(token)
    if not conta_id:
        raise HTTPException(401, "Sessão expirada.")
    return conta_id


# ---------------------------------------------------------------- jogo

@app.get("/api/dados")
def dados():
    return {
        "nome": D.NOME_JOGO, "prologo": D.PROLOGO, "classes": D.CLASSES, "acoes": D.ACOES,
        "atributos": D.ATRIBUTOS, "raridades": D.RARIDADES, "slots": {k: v["nome"] for k, v in D.SLOTS.items()},
        "consumiveis": D.CONSUMIVEIS, "trabalhos": D.TRABALHOS, "capitulos": D.CAPITULOS,
        "premium": D.PREMIUM, "pacotes": D.PACOTES_LAGRIMAS, "zonas": {k: v["nome"] for k, v in ZONAS.items()},
        "escala": R.ESCALA, "aparencia": D.APARENCIA,
        "retratos": D.RETRATOS, "estagios_retrato": D.ESTAGIOS_RETRATO,
        "niveis": {"classe": D.NIVEL_CLASSE, "especializacao": D.NIVEL_ESPECIALIZACAO, "eclipse": D.NIVEL_ECLIPSE},
        "regioes": [{"id": r["id"], "nome": r["nome"], "nivel": r["nivel"], "tema": r["tema"]} for r in D.REGIOES],
        "artes": artes_disponiveis(),
    }


def artes_disponiveis():
    """Imagens em web/img (ex.: img/retratos/guerreiro.png -> chave "retratos/guerreiro").
    O cliente usa a imagem quando existe e cai no desenho SVG quando não existe."""
    pasta = os.path.join(WEB, "img")
    artes = {}
    for raiz, _, arquivos in os.walk(pasta):
        for nome in arquivos:
            base, ext = os.path.splitext(nome)
            if ext.lower() in (".png", ".webp", ".jpg", ".jpeg"):
                rel = os.path.relpath(os.path.join(raiz, nome), pasta).replace(os.sep, "/")
                artes[rel.rsplit(".", 1)[0].lower()] = "/static/img/" + rel
    return artes


@app.get("/api/estado")
def estado(authorization: str = Header(None)):
    cid = conta(authorization)
    with db.TRAVA:
        p = db.carregar(cid)
        R.atualizar(p)
        db.salvar(cid, p)
    return R.visao(p)


ACOES = {
    "missao_iniciar": lambda p, a: R.iniciar_missao(p, a["id"]),
    "missao_concluir": lambda p, a: R.concluir_missao(p),
    "missao_cancelar": lambda p, a: R.cancelar_missao(p),
    "capitulo": lambda p, a: R.lutar_capitulo(p),
    "trabalho_iniciar": lambda p, a: R.iniciar_trabalho(p, a["id"], a["horas"]),
    "trabalho_concluir": lambda p, a: R.concluir_trabalho(p),
    "trabalho_cancelar": lambda p, a: R.cancelar_trabalho(p),
    "treinar": lambda p, a: R.treinar(p, a["atributo"]),
    "evoluir": lambda p, a: R.evoluir(p, a["classe"]),
    "retrato": lambda p, a: R.escolher_retrato(p, a["id"]),
    "retrato_comprar": lambda p, a: R.comprar_retrato(p, a["id"]),
    "equipar": lambda p, a: R.equipar(p, a["id"]),
    "desequipar": lambda p, a: R.desequipar(p, a["slot"]),
    "vender": lambda p, a: R.vender(p, a["id"]),
    "roteiro": lambda p, a: R.salvar_roteiro(p, a["roteiro"], a["padrao"], a["regra"]),
    "loja_comprar": lambda p, a: R.comprar_item(p, a["id"]),
    "consumivel_comprar": lambda p, a: R.comprar_consumivel(p, a["id"]),
    "duelo": lambda p, a: R.duelar(p, a["id"]),
    "espionar": lambda p, a: R.espionar(p, a["id"]),
    "lagrimas_comprar": lambda p, a: R.comprar_lagrimas(p, a["id"]),
    "premium": lambda p, a: R.usar_premium(p, a["id"]),
}


@app.post("/api/acao/{nome}")
def acao(nome: str, corpo: dict, authorization: str = Header(None)):
    cid = conta(authorization)
    if nome not in ACOES:
        raise R.ErroJogo("Ação desconhecida.")
    with db.TRAVA:
        p = db.carregar(cid)
        R.atualizar(p)
        try:
            resultado = ACOES[nome](p, corpo)
        except KeyError:
            raise R.ErroJogo("Parâmetros faltando.")
        db.salvar(cid, p)
    return {"resultado": resultado, "estado": R.visao(p)}


@app.get("/api/ranking")
def ranking():
    linhas = [{"nome": p["nome"], "nivel": p["nivel"], "classe": p["classe"], "honra": p["honra"], "npc": False,
               "aparencia": R.visual(p)}
              for _, p in db.todos_estados()]
    if len(linhas) < 15:  # protótipo: completa a tabela com NPCs fixos
        for i, nome in enumerate(D.NOMES_JOGADORES[:15 - len(linhas)]):
            linhas.append({"nome": nome, "nivel": 1 + (i * 7) % 13, "classe": list(D.CLASSES)[i % 3],
                           "honra": (i * 137) % 600, "npc": True})
    linhas.sort(key=lambda x: -x["honra"])
    return {"linhas": linhas, "arena_online": ARENA.online()}


@app.websocket("/ws/arena")
async def ws_arena(ws: WebSocket, token: str = ""):
    cid = db.conta_da_sessao(token)
    await ws.accept()
    if not cid:
        await ws.send_json({"tipo": "erro", "erro": "Sessão inválida."})
        await ws.close()
        return
    try:
        sala, sou_dono = await ARENA.entrar(cid, ws)
        if sou_dono:
            asyncio.create_task(sala.rodar())
        while not sala.fim:
            msg = await ws.receive_json()
            if msg.get("tipo") == "jogada":
                sala.receber(ws, msg)
            elif msg.get("tipo") == "desistir":
                sala.desistir(ws)
    except (WebSocketDisconnect, RuntimeError):
        pass
    finally:
        ARENA.sair(ws)


# ---------------------------------------------------------------- arquivos do site

app.mount("/static", StaticFiles(directory=WEB), name="static")


@app.get("/")
def index():
    return FileResponse(os.path.join(WEB, "index.html"))
