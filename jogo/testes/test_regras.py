"""Testes rápidos das regras: python -m pytest testes/ (na pasta jogo/)."""
import random

from servidor import regras as R


def novo():
    return R.novo_jogador("Teste", "mercenario")


def test_missao_completa():
    p = novo()
    of = p["ofertas"][0]
    R.iniciar_missao(p, of["id"])
    assert p["folego"] == 100 - of["folego"]
    p["missao"]["fim"] = 0
    res = R.concluir_missao(p)
    assert p["missao"] is None and len(p["ofertas"]) == 3
    assert res["luta"]["rounds"]


def test_nivel1_vence_maioria_das_missoes():
    random.seed(1)
    vit = 0
    for _ in range(200):
        p = novo()
        st, rot = R.gerar_monstro("Lobo", 1)
        vit += R.luta_jogador(p, st, rot)["venceu_a"]
    assert vit > 120, vit


def test_pesado_quebra_defesa_e_esquiva_evita_pesado():
    a = R.stats_combate(novo())
    b = dict(a)
    random.seed(3)
    assert R._golpe(a, b, "esquiva", "pesado")["nota"] == "contra-ataque"
    g = R._golpe(a, b, "pesado", "esquiva")
    assert g["dano"] == 0


def test_trabalho_e_treino():
    p = novo()
    R.iniciar_trabalho(p, "coveiro", 2)
    p["trabalho"]["fim"] = 0
    ouro = p["ouro"]
    R.concluir_trabalho(p)
    assert p["ouro"] > ouro
    f = p["attr"]["for"]
    R.treinar(p, "for")
    assert p["attr"]["for"] == f + 1


def test_duelo_e_roteiro():
    p = novo()
    R.salvar_roteiro(p, ["defesa", "esquiva", "furia", "cura", "magia", "pesado"], "ataque",
                     {"ativa": True, "limite": 40, "acao": "cura"})
    res = R.duelar(p, p["duelos"]["oponentes"][0]["id"])
    assert "venceu" in res
    try:
        R.duelar(p, p["duelos"]["oponentes"][0]["id"])
        assert False, "deveria estar em cooldown"
    except R.ErroJogo:
        pass


def test_itens_e_premium():
    p = novo()
    for _ in range(50):
        it = R.gerar_item(5)
        assert it["valor"] > 0
    p["lagrimas"] = 100
    R.usar_premium(p, "bau")
    assert p["mochila"][0]["raridade"] in ("raro", "epico", "amaldicoado")
    R.equipar(p, p["mochila"][0]["id"])
    R.visao(p)
