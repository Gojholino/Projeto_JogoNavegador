"""Testes das regras: python -m pytest testes/ (na pasta jogo/)."""
import random

import pytest

from servidor import dados as D
from servidor import regras as R


def novo():
    return R.novo_jogador("Teste")


def test_comeca_como_recruta_com_acoes_basicas():
    p = novo()
    assert p["classe"] == "recruta"
    assert set(R.stats_combate(p)["acoes"]) == {"ataque", "pesado", "defesa", "esquiva"}


def test_missao_completa():
    p = novo()
    of = p["ofertas"][0]
    R.iniciar_missao(p, of["id"])
    assert p["folego"] == 100 - of["folego"]
    p["missao"]["fim"] = 0
    res = R.concluir_missao(p)
    assert p["missao"] is None and len(p["ofertas"]) == 3
    assert res["luta"]["rounds"]


def test_arvore_de_classes():
    p = novo()
    with pytest.raises(R.ErroJogo):
        R.evoluir(p, "guerreiro")  # nível 1
    p["nivel"] = 10
    with pytest.raises(R.ErroJogo):
        R.evoluir(p, "paladino")  # pulando etapa
    R.evoluir(p, "guerreiro")
    assert "furia" in R.stats_combate(p)["acoes"]
    with pytest.raises(R.ErroJogo):
        R.evoluir(p, "paladino")  # nível 10 < 30
    p["nivel"] = 30
    R.evoluir(p, "paladino")
    st = R.stats_combate(p)
    assert {"furia", "cura"} <= set(st["acoes"])
    assert st["pas"]["hp"] == pytest.approx(1.1)
    assert R.caminho("paladino") == ["recruta", "guerreiro", "paladino"]


def test_todas_as_classes_tem_roteiro_valido():
    for cid, c in D.CLASSES.items():
        p = novo()
        p["nivel"] = c["nivel"]
        p["classe"] = cid
        R.salvar_roteiro(p, list(c["roteiro"]), "ataque", {"ativa": True, "limite": 30, "acao": "defesa"})


def test_roteiro_nao_aceita_acao_bloqueada():
    p = novo()
    with pytest.raises(R.ErroJogo):
        R.salvar_roteiro(p, ["magia"] * 6, "ataque", {"ativa": False, "limite": 30, "acao": "defesa"})


def test_pesado_quebra_defesa_e_esquiva_evita_pesado():
    a = R.stats_combate(novo())
    b = dict(a)
    random.seed(3)
    assert R._golpe(a, b, "esquiva", "pesado")["nota"] == "contra-ataque"
    assert R._golpe(a, b, "pesado", "esquiva")["dano"] == 0


def test_eclipse_libera_terras_veladas():
    p = novo()
    p["nivel"] = 100
    assert R.regiao_do_nivel(p)["id"] == "aurelia"
    p["despertado"] = True
    assert R.regiao_do_nivel(p)["id"] == "terras-veladas"
    assert "marca" in R.stats_combate(p)["acoes"]


def test_veneno_e_dreno():
    random.seed(5)
    p = novo()
    p["nivel"] = 30
    p["classe"] = "envenenador"
    q = novo()
    q["nivel"] = 30
    q["classe"] = "necromante"
    luta = R.luta_automatica(R.stats_combate(p), R.stats_combate(q), ["ataque"] * 6, ["magia", "defesa"] * 3)
    assert any(r["veneno_b"] for r in luta["rounds"])
    assert any(r["golpe_b"].get("dreno") for r in luta["rounds"])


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


def test_duelo_e_cooldown():
    p = novo()
    res = R.duelar(p, p["duelos"]["oponentes"][0]["id"])
    assert "venceu" in res
    with pytest.raises(R.ErroJogo):
        R.duelar(p, p["duelos"]["oponentes"][0]["id"])


def test_migra_save_antigo():
    p = novo()
    p.pop("versao")
    p["classe"] = "herege"
    p["nivel"] = 12
    R.migrar(p)
    assert p["classe"] == "mago" and p["versao"] == R.VERSAO_ESTADO


def test_itens_e_premium():
    p = novo()
    for _ in range(50):
        assert R.gerar_item(5)["valor"] > 0
    p["lagrimas"] = 100
    R.usar_premium(p, "bau")
    assert p["mochila"][0]["raridade"] in ("raro", "epico", "amaldicoado")
    R.equipar(p, p["mochila"][0]["id"])
    R.visao(p)


def test_aparencia():
    p = R.novo_jogador("Teste", aparencia={"sexo": "f", "cabelo": "tranca", "olhos": "verde"})
    assert p["aparencia"]["barba"] == "nenhuma" and p["aparencia"]["cabelo"] == "tranca"
    lag = p["lagrimas"]
    assert R.mudar_aparencia(p, {**p["aparencia"], "pele": "escura"})["custo"] == 0  # 1ª edição grátis
    assert R.mudar_aparencia(p, dict(p["aparencia"]))["custo"] == 0  # nada mudou
    assert R.mudar_aparencia(p, {**p["aparencia"], "cicatriz": "olho"})["custo"] == D.APARENCIA["custo"]
    assert p["lagrimas"] == lag - D.APARENCIA["custo"]
    for ruim in ({"sexo": "x"}, {"cabelo": "nao-existe"}, {"sexo": "f", "barba": "cheia"}, {"olhos": 3}):
        with pytest.raises(R.ErroJogo):
            R.validar_aparencia(ruim)
    velho = R.novo_jogador("Velho")
    velho["aparencia"] = {"sexo": "m", "rosto": 2, "estilo": "b"}  # formato antigo
    R.atualizar(velho)
    assert velho["aparencia"]["barba"] == "cheia" and velho["aparencia"]["cor_cabelo"] == "ruivo"
    del velho["aparencia"]
    R.atualizar(velho)
    assert velho["aparencia"] == R.APARENCIA_PADRAO
    for _ in range(30):
        R.validar_aparencia(R.gerar_oponente(5)["aparencia"])
