"""Transforma as imagens do Gemini em camadas transparentes para o personagem do jogador.

Como usar (na pasta jogo/):
    pip install -r ferramentas/requirements.txt
    python ferramentas/recortar_camadas.py

Entrada: arte_bruta/personagem/
    base-m.png             molde (careca, sem barba, fundo magenta #FF00FF)  -> vira a camada "base"
    base-m-escura.png      (opcional) molde com outro tom de pele
    cabelo-m-curto.png     o MOLDE editado pelo Gemini com só o cabelo adicionado
    barba-m-cheia.png      ... só a barba
    cicatriz-m-olho.png    ... só a cicatriz
    roupa-m-guerreiro.png  ... só a roupa trocada
    cabelo-atras-m-longo.png  (opcional) parte do cabelo que fica atrás dos ombros

Saída: web/img/camadas/<mesmo nome>.png (768x1024, fundo transparente)
       arte_bruta/previa/<nome>.png  (camada sobre o molde e sobre xadrez, para conferir)

Como funciona: compara cada imagem editada com o molde do mesmo sexo e guarda só o que mudou.
Por isso o Gemini precisa manter o resto da imagem igual. Se ele mexer no rosto ou no enquadramento,
o script avisa ("mudou demais") e é melhor gerar de novo.
"""
import argparse
import os
import sys

import numpy as np
from PIL import Image, ImageFilter

RAIZ = os.path.join(os.path.dirname(__file__), "..")
TAMANHO = (768, 1024)
EXTS = (".png", ".jpg", ".jpeg", ".webp")


def abrir(caminho):
    return Image.open(caminho).convert("RGB").resize(TAMANHO, Image.LANCZOS)


def cor_de_fundo(im):
    a = np.asarray(im)
    cantos = np.concatenate([a[:20, :20].reshape(-1, 3), a[:20, -20:].reshape(-1, 3),
                             a[-20:, :20].reshape(-1, 3), a[-20:, -20:].reshape(-1, 3)])
    return np.median(cantos, axis=0)


def tirar_fundo(im, tolerancia=60):
    """Fundo liso -> transparente, só a parte ligada às bordas (o que está dentro do personagem fica)."""
    a = np.asarray(im).astype(np.int16)
    perto = np.abs(a - cor_de_fundo(im)).max(axis=2) < tolerancia
    fundo = np.zeros_like(perto)
    fundo[0, :], fundo[-1, :], fundo[:, 0], fundo[:, -1] = perto[0, :], perto[-1, :], perto[:, 0], perto[:, -1]
    while True:  # inundação a partir das bordas
        cresce = fundo.copy()
        cresce[1:] |= fundo[:-1]
        cresce[:-1] |= fundo[1:]
        cresce[:, 1:] |= fundo[:, :-1]
        cresce[:, :-1] |= fundo[:, 1:]
        cresce &= perto
        if (cresce == fundo).all():
            break
        fundo = cresce
    mascara = Image.fromarray(((~fundo) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
    rgba = im.convert("RGBA")
    rgba.putalpha(mascara)
    return rgba


def deslocamento(base, outra):
    """Correlação de fase: quanto a imagem editada andou em relação ao molde (em pixels)."""
    g1 = np.asarray(base.convert("L"), dtype=np.float32)
    g2 = np.asarray(outra.convert("L"), dtype=np.float32)
    f = np.fft.fft2(g1) * np.conj(np.fft.fft2(g2))
    r = np.abs(np.fft.ifft2(f / (np.abs(f) + 1e-6)))
    dy, dx = np.unravel_index(np.argmax(r), r.shape)
    h, w = g1.shape
    dy = dy - h if dy > h // 2 else dy
    dx = dx - w if dx > w // 2 else dx
    return int(dx), int(dy)


def sem_magenta(im, personagem):
    """Tira o reflexo rosa do fundo nas bordas (só perto do fundo, para não estragar roupas roxas)."""
    a = np.asarray(im).astype(np.int16)
    borda = np.asarray(Image.fromarray((~personagem * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9))) > 0
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    excesso = np.clip(np.minimum(r, b) - g, 0, None) * borda
    a[..., 0] -= excesso
    a[..., 2] -= excesso
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def frente(im, tolerancia=60):
    """Máscara (bool) do que não é fundo liso."""
    return np.asarray(tirar_fundo(im, tolerancia).getchannel("A")) > 128


def recortar(base, editada, limite=30, roupa=False):
    dx, dy = deslocamento(base, editada)
    if abs(dx) > 40 or abs(dy) > 40:
        dx = dy = 0
    if dx or dy:
        editada = editada.transform(TAMANHO, Image.AFFINE, (1, 0, -dx, 0, 1, -dy), resample=Image.BILINEAR)
    b = np.asarray(base.filter(ImageFilter.GaussianBlur(1.5))).astype(np.int16)
    e = np.asarray(editada.filter(ImageFilter.GaussianBlur(1.5))).astype(np.int16)
    mudou = np.abs(b - e).max(axis=2) > limite
    h = mudou.shape[0]
    # região dos olhos (o molde pede olhos a ~30% da altura, centro horizontal): não deveria mudar
    olhos = mudou[int(h * .26):int(h * .38), int(mudou.shape[1] * .36):int(mudou.shape[1] * .64)].mean()
    personagem = frente(editada)
    if roupa:
        # roupa: todo o personagem abaixo do queixo (cores parecidas com a roupa antiga também contam)
        corpo = personagem.copy()
        corpo[:int(h * .48)] = False
        mudou = mudou | corpo
    mudou &= personagem  # o fundo nunca entra na camada (ex.: algo do molde que sumiu na edição)
    m = Image.fromarray((mudou * 255).astype(np.uint8))
    m = m.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.MinFilter(3))  # limpa pontinhos e fecha buracos
    m = m.filter(ImageFilter.GaussianBlur(1.5))
    rgba = sem_magenta(editada, personagem).convert("RGBA")
    rgba.putalpha(m)
    proporcao = (np.asarray(m) > 128).mean()
    return rgba, proporcao, (dx, dy), olhos


def xadrez():
    x = np.indices((TAMANHO[1], TAMANHO[0])).sum(axis=0) // 24 % 2
    return Image.fromarray((x * 40 + 60).astype(np.uint8)).convert("RGBA")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--entrada", default=os.path.join(RAIZ, "arte_bruta", "personagem"))
    ap.add_argument("--saida", default=os.path.join(RAIZ, "web", "img", "camadas"))
    ap.add_argument("--previa", default=os.path.join(RAIZ, "arte_bruta", "previa"))
    ap.add_argument("--limite", type=int, default=30, help="sensibilidade (menor = pega mais coisa)")
    args = ap.parse_args()
    if not os.path.isdir(args.entrada):
        sys.exit(f"Pasta não encontrada: {args.entrada}")
    os.makedirs(args.saida, exist_ok=True)
    os.makedirs(args.previa, exist_ok=True)

    arquivos = {os.path.splitext(n)[0].lower(): os.path.join(args.entrada, n)
                for n in sorted(os.listdir(args.entrada)) if n.lower().endswith(EXTS)}
    bases = {n: abrir(c) for n, c in arquivos.items() if n.startswith("base-")}
    if not bases:
        sys.exit("Falta o molde: base-m.png e/ou base-f.png")
    ok, avisos = [], []
    for nome, im in bases.items():
        rgba = tirar_fundo(im)
        limpa = sem_magenta(im, np.asarray(rgba.getchannel("A")) > 128).convert("RGBA")
        limpa.putalpha(rgba.getchannel("A"))
        limpa.save(os.path.join(args.saida, nome + ".png"))
        ok.append(nome)
    for nome, caminho in arquivos.items():
        if nome.startswith("base-"):
            continue
        partes = nome.split("-")
        sexo = next((p for p in partes if p in ("m", "f")), None)
        base = bases.get(f"base-{sexo}")
        if base is None:
            avisos.append(f"{nome}: sem molde base-{sexo} (o nome precisa ter -m- ou -f-)")
            continue
        camada, prop, (dx, dy), olhos = recortar(base, abrir(caminho), args.limite, roupa=nome.startswith("roupa"))
        camada.save(os.path.join(args.saida, nome + ".png"))
        previa = Image.new("RGBA", (TAMANHO[0] * 2, TAMANHO[1]))
        previa.paste(Image.alpha_composite(base.convert("RGBA"), camada), (0, 0))
        previa.paste(Image.alpha_composite(xadrez(), camada), (TAMANHO[0], 0))
        previa.convert("RGB").resize((TAMANHO[0], TAMANHO[1] // 2)).save(os.path.join(args.previa, nome + ".png"))
        txt = f"{nome}: {prop:.0%} da imagem" + (f", alinhado {dx},{dy}px" if dx or dy else "")
        limite_ok = 0.55 if nome.startswith("roupa") else 0.30
        if olhos > 0.35 and not nome.startswith("cicatriz"):
            avisos.append(txt + " -> o rosto mudou; o Gemini redesenhou a cabeça. Gere de novo.")
        elif prop > limite_ok:
            avisos.append(txt + " -> mudou demais; o Gemini provavelmente redesenhou a imagem toda. Gere de novo.")
        elif prop < 0.003:
            avisos.append(txt + " -> quase nada mudou; confira se a edição foi feita.")
        else:
            ok.append(txt)
    print("Camadas salvas em", os.path.abspath(args.saida))
    for t in ok:
        print("  ok   ", t)
    for t in avisos:
        print("  AVISO", t)
    print("Prévias para conferir em", os.path.abspath(args.previa))


if __name__ == "__main__":
    main()
