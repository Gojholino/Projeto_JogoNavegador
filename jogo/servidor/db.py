"""Persistência em SQLite (arquivo único, sem servidor de banco).

Para produção: trocar por PostgreSQL mantendo a mesma interface.
"""
import hashlib
import json
import os
import secrets
import sqlite3
import threading
import time

CAMINHO = os.environ.get("JC_DB", os.path.join(os.path.dirname(__file__), "..", "jogo.db"))
TRAVA = threading.RLock()  # protótipo: uma trava global garante que ninguém pisa no estado de ninguém
_con = None


def con():
    global _con
    if _con is None:
        _con = sqlite3.connect(CAMINHO, check_same_thread=False)
        _con.executescript("""
            CREATE TABLE IF NOT EXISTS contas (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                usuario TEXT UNIQUE NOT NULL,
                senha_hash TEXT NOT NULL,
                sal TEXT NOT NULL,
                criado_em REAL NOT NULL
            );
            CREATE TABLE IF NOT EXISTS jogadores (
                conta_id INTEGER PRIMARY KEY REFERENCES contas(id),
                estado TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS sessoes (
                token TEXT PRIMARY KEY,
                conta_id INTEGER NOT NULL REFERENCES contas(id),
                criado_em REAL NOT NULL
            );
        """)
    return _con


def _hash(senha, sal):
    return hashlib.pbkdf2_hmac("sha256", senha.encode(), bytes.fromhex(sal), 200_000).hex()


def criar_conta(usuario, senha, estado):
    with TRAVA:
        c = con()
        if c.execute("SELECT 1 FROM contas WHERE usuario = ?", (usuario,)).fetchone():
            return None
        sal = secrets.token_hex(16)
        cur = c.execute("INSERT INTO contas (usuario, senha_hash, sal, criado_em) VALUES (?, ?, ?, ?)",
                        (usuario, _hash(senha, sal), sal, time.time()))
        conta_id = cur.lastrowid
        c.execute("INSERT INTO jogadores (conta_id, estado) VALUES (?, ?)", (conta_id, json.dumps(estado)))
        c.commit()
        return conta_id


def verificar_login(usuario, senha):
    with TRAVA:
        row = con().execute("SELECT id, senha_hash, sal FROM contas WHERE usuario = ?", (usuario,)).fetchone()
    if row and secrets.compare_digest(row[1], _hash(senha, row[2])):
        return row[0]
    return None


def criar_sessao(conta_id):
    token = secrets.token_urlsafe(32)
    with TRAVA:
        c = con()
        c.execute("INSERT INTO sessoes (token, conta_id, criado_em) VALUES (?, ?, ?)", (token, conta_id, time.time()))
        c.commit()
    return token


def conta_da_sessao(token):
    if not token:
        return None
    with TRAVA:
        row = con().execute("SELECT conta_id FROM sessoes WHERE token = ?", (token,)).fetchone()
    return row[0] if row else None


def carregar(conta_id):
    with TRAVA:
        row = con().execute("SELECT estado FROM jogadores WHERE conta_id = ?", (conta_id,)).fetchone()
    return json.loads(row[0]) if row else None


def salvar(conta_id, estado):
    with TRAVA:
        c = con()
        c.execute("UPDATE jogadores SET estado = ? WHERE conta_id = ?", (json.dumps(estado), conta_id))
        c.commit()


def todos_estados():
    with TRAVA:
        rows = con().execute("SELECT conta_id, estado FROM jogadores").fetchall()
    return [(r[0], json.loads(r[1])) for r in rows]
