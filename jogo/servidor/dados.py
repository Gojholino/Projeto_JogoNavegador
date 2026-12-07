"""Dados fixos do jogo: história, classes, inimigos, itens, loja.

Tudo que é "conteúdo" fica aqui, separado das regras (regras.py).
A história é lenta de propósito: 100 níveis de guerra entre homens antes do Eclipse.
"""

NOME_JOGO = "Juramento de Cinzas"

PROLOGO = (
    "Valmora queimou numa noite de outono. Saqueadores vieram pela estrada do sal, e quando o sol nasceu "
    "não havia mais vila — só fumaça, corvos e você, com uma espada que não sabia usar.\n\n"
    "O Reino de Valdren sangra numa guerra entre barões. Onde há guerra, há trabalho para quem vende a espada. "
    "Dizem que a Companhia do Corvo Cinzento, do Comandante Lothar Vane, aceita qualquer um que sobreviva "
    "à primeira batalha.\n\n"
    "Você não tem casa, nem nome, nem senhor. Só tem raiva — e isso, por enquanto, basta."
)

ATRIBUTOS = {
    "for": {"nome": "Força", "desc": "Dano físico."},
    "agi": {"nome": "Agilidade", "desc": "Esquiva e acerto crítico."},
    "vig": {"nome": "Vigor", "desc": "Pontos de vida."},
    "von": {"nome": "Vontade", "desc": "Magia, cura e resistência mágica."},
}

# ---------------------------------------------------------------- classes
# Árvore: Recruta -> (nível 10) classe -> (nível 30) especialização.
# Depois do nível 100 e do Eclipse, todo caminho ganha a Fúria da Marca.
# bonus: atributos ganhos ao evoluir · acoes: ações de roteiro liberadas · passivas: modificadores de combate
NIVEL_CLASSE = 10
NIVEL_ESPECIALIZACAO = 30
NIVEL_ECLIPSE = 100

CLASSES = {
    "recruta": {
        "nome": "Recruta", "pai": None, "nivel": 1, "base": {"for": 6, "agi": 6, "vig": 6, "von": 4},
        "desc": "Um sobrevivente com uma espada emprestada. Tudo começa aqui.",
        "acoes": ["ataque", "pesado", "defesa", "esquiva"], "bonus": {}, "passivas": {},
        "roteiro": ["ataque", "ataque", "pesado", "defesa", "pesado", "ataque"],
    },
    "guerreiro": {
        "nome": "Guerreiro", "pai": "recruta", "nivel": NIVEL_CLASSE,
        "desc": "A linha de frente. Armadura pesada, golpes pesados e a Fúria de quem não recua.",
        "acoes": ["furia"], "bonus": {"for": 4, "vig": 4}, "passivas": {"hp": 1.10},
        "roteiro": ["ataque", "pesado", "defesa", "furia", "pesado", "ataque"],
    },
    "barbaro": {
        "nome": "Bárbaro", "pai": "guerreiro", "nivel": NIVEL_ESPECIALIZACAO,
        "desc": "Esqueceu a técnica e lembrou do ódio. A Fúria dele derruba portões.",
        "acoes": [], "bonus": {"for": 8, "vig": 4}, "passivas": {"furia": 1.25, "fis": 1.10},
        "roteiro": ["pesado", "ataque", "furia", "pesado", "defesa", "pesado"],
    },
    "paladino": {
        "nome": "Paladino", "pai": "guerreiro", "nivel": NIVEL_ESPECIALIZACAO,
        "desc": "Cavaleiro de juramento. Escudo firme, fé teimosa e a Luz Sagrada que fecha feridas.",
        "acoes": ["cura"], "bonus": {"vig": 6, "von": 6}, "passivas": {"defesa": 0.6, "cura": 1.3, "fis": 1.1},
        "roteiro": ["ataque", "defesa", "pesado", "cura", "furia", "ataque"],
    },
    "arqueiro": {
        "nome": "Arqueiro", "pai": "recruta", "nivel": NIVEL_CLASSE,
        "desc": "Mata antes de ser visto. O Disparo atravessa escudos que espada nenhuma atravessa.",
        "acoes": ["disparo"], "bonus": {"agi": 6, "for": 2}, "passivas": {"crit": 0.04},
        "roteiro": ["disparo", "esquiva", "disparo", "ataque", "disparo", "ataque"],
    },
    "patrulheiro": {
        "nome": "Patrulheiro", "pai": "arqueiro", "nivel": NIVEL_ESPECIALIZACAO,
        "desc": "Vive na estrada e no mato. Esquiva como um lobo e conhece as ervas que fecham cortes.",
        "acoes": ["cura"], "bonus": {"agi": 6, "vig": 6}, "passivas": {"esquiva": 0.07, "disparo": 1.3},
        "roteiro": ["disparo", "esquiva", "disparo", "cura", "disparo", "esquiva"],
    },
    "atirador": {
        "nome": "Atirador de Elite", "pai": "arqueiro", "nivel": NIVEL_ESPECIALIZACAO,
        "desc": "Uma flecha, um olho. Paciência fria e disparos que acham a fresta da armadura.",
        "acoes": [], "bonus": {"agi": 10, "for": 2}, "passivas": {"disparo": 1.45, "crit": 0.07},
        "roteiro": ["esquiva", "disparo", "disparo", "esquiva", "disparo", "disparo"],
    },
    "mago": {
        "nome": "Mago", "pai": "recruta", "nivel": NIVEL_CLASSE,
        "desc": "Estudou o que a Igreja proíbe. O fogo dele ignora armadura e esquiva.",
        "acoes": ["magia"], "bonus": {"von": 8, "vig": 2}, "passivas": {"mag": 1.4},
        "roteiro": ["magia", "magia", "defesa", "magia", "magia", "esquiva"],
    },
    "elementalista": {
        "nome": "Elementalista", "pai": "mago", "nivel": NIVEL_ESPECIALIZACAO,
        "desc": "Fogo, gelo e raio obedecem. Pouca defesa, muita destruição.",
        "acoes": [], "bonus": {"von": 10, "agi": 2}, "passivas": {"mag": 1.05},
        "roteiro": ["magia", "magia", "esquiva", "magia", "magia", "defesa"],
    },
    "necromante": {
        "nome": "Necromante", "pai": "mago", "nivel": NIVEL_ESPECIALIZACAO,
        "desc": "Conversa com os mortos e cobra juros em sangue: a magia dele rouba vida.",
        "acoes": ["cura"], "bonus": {"von": 8, "vig": 4}, "passivas": {"dreno": 0.1, "mag": 0.8, "hp": 1.05},
        "roteiro": ["magia", "magia", "esquiva", "magia", "cura", "magia"],
    },
    "assassino": {
        "nome": "Assassino", "pai": "recruta", "nivel": NIVEL_CLASSE,
        "desc": "Faca no escuro. O Golpe Furtivo pune quem se expõe para atacar.",
        "acoes": ["furtivo"], "bonus": {"agi": 5, "for": 3}, "passivas": {"crit": 0.03},
        "roteiro": ["esquiva", "furtivo", "ataque", "furtivo", "esquiva", "furtivo"],
    },
    "lamina": {
        "nome": "Lâmina Sombria", "pai": "assassino", "nivel": NIVEL_ESPECIALIZACAO,
        "desc": "Não erra o ponto vital. Críticos devastadores e furtivos ainda mais letais.",
        "acoes": [], "bonus": {"agi": 8, "for": 4}, "passivas": {"crit_mult": 2.0, "furtivo": 1.1},
        "roteiro": ["esquiva", "furtivo", "furtivo", "esquiva", "furtivo", "ataque"],
    },
    "envenenador": {
        "nome": "Envenenador", "pai": "assassino", "nivel": NIVEL_ESPECIALIZACAO,
        "desc": "Um arranhão basta. Cada golpe físico envenena e o veneno faz o resto.",
        "acoes": [], "bonus": {"agi": 6, "von": 6}, "passivas": {"veneno": 0.07, "crit": 0.03},
        "roteiro": ["ataque", "esquiva", "furtivo", "ataque", "defesa", "furtivo"],
    },
}

# Ações do roteiro de combate automático (missões e duelos offline).
ACOES = {
    "ataque": {"nome": "Ataque", "desc": "Golpe padrão, confiável."},
    "pesado": {"nome": "Golpe Pesado", "desc": "170% de dano e quebra a Defesa, mas a Esquiva evita."},
    "defesa": {"nome": "Defesa Absoluta", "desc": "Quase anula Ataque e Fúria e revida 50%. Vulnerável ao Golpe Pesado."},
    "esquiva": {"nome": "Esquiva", "desc": "Evita o Golpe Pesado e contra-ataca. 50% de evitar Ataque. Inútil contra Magia."},
    "furia": {"nome": "Fúria", "desc": "230% de dano, 1x por luta, a partir do round 3. Você recebe +25% de dano no round."},
    "cura": {"nome": "Cura", "desc": "Cura 15% da vida + Vontade. Máx. 2 por luta (depois vira Defesa)."},
    "magia": {"nome": "Bola de Fogo", "desc": "Dano por Vontade, ignora armadura e esquiva. Em rounds seguidos, perde 30% de força."},
    "disparo": {"nome": "Disparo", "desc": "140% de dano. A Defesa só segura 30%. A Esquiva evita metade das vezes."},
    "furtivo": {"nome": "Golpe Furtivo", "desc": "180% contra quem está atacando, mas fraco contra Defesa e Esquiva."},
    "marca": {"nome": "Fúria da Marca", "desc": "Só depois do Eclipse. 280% de dano, 1x por luta, a partir do round 3."},
}

RARIDADES = [
    {"id": "comum", "nome": "Comum", "mult": 1.0, "peso": 60, "bonus": 0},
    {"id": "incomum", "nome": "Incomum", "mult": 1.25, "peso": 26, "bonus": 1},
    {"id": "raro", "nome": "Raro", "mult": 1.55, "peso": 10, "bonus": 2},
    {"id": "epico", "nome": "Épico", "mult": 2.0, "peso": 3.3, "bonus": 3},
    {"id": "amaldicoado", "nome": "Amaldiçoado", "mult": 2.7, "peso": 0.7, "bonus": 4},
]

SLOTS = {
    "arma": {"nome": "Arma", "bases": ["Espada Bastarda", "Machado de Guerra", "Montante", "Maça Cravejada",
                                       "Falcione", "Mangual", "Arco Longo", "Besta Pesada", "Cajado de Freixo",
                                       "Adagas Gêmeas", "Lança de Cavalaria"]},
    "elmo": {"nome": "Elmo", "bases": ["Elmo de Balde", "Capuz de Malha", "Elmo Fechado", "Máscara de Ferro"],
             "armadura": 0.5},
    "armadura": {"nome": "Armadura", "bases": ["Gibão Acolchoado", "Cota de Malha", "Couraça Amassada",
                                               "Armadura de Placas"], "armadura": 1.0},
    "luvas": {"nome": "Luvas", "bases": ["Manoplas", "Luvas de Couro Cru", "Braçadeiras"], "armadura": 0.3},
    "botas": {"nome": "Botas", "bases": ["Botas de Marcha", "Grevas", "Sapatos de Ferro"], "armadura": 0.4},
    "amuleto": {"nome": "Amuleto", "bases": ["Relicário", "Dente de Lobo", "Rosário Partido", "Olho de Vidro"]},
    "anel": {"nome": "Anel", "bases": ["Anel de Sinete", "Aro de Osso", "Anel do Juramento", "Elo de Corrente"]},
}

SUFIXOS = {
    "comum": ["", " Gasto", " de Soldado"],
    "incomum": [" do Desertor", " da Vigília", " do Corvo"],
    "raro": [" Sangrento", " do Carrasco", " do Barão"],
    "epico": [" do Último Cerco", " de Corvo-Alto", " do Campeão"],
    "amaldicoado": [" que Sussurra", " do Juramento Quebrado", " Faminto"],
}

CONSUMIVEIS = {
    "pocao": {"nome": "Poção de Sangue", "desc": "Arena: cura 30% da vida.", "preco": 40},
    "fumaca": {"nome": "Bomba de Fumaça", "desc": "Arena: 60% de chance de evitar o golpe do round.", "preco": 60},
    "oleo": {"nome": "Óleo Incendiário", "desc": "Arena: +50% de dano no round e o bloqueio só reduz metade.", "preco": 60},
}

# ---------------------------------------------------------------- mundo
# Até o nível 100 o inimigo é o homem. Os demônios só aparecem depois do Eclipse.
REGIOES = [
    {
        "id": "valmora", "nome": "Vale de Valmora", "nivel": 1, "tema": "sangue",
        "inimigos": ["Saqueador Faminto", "Lobo Cinzento", "Desertor", "Contrabandista de Sal",
                     "Cão de Guerra Solto", "Ladrão de Estrada"],
        "textos": [
            "Um moleiro implora: algo leva as ovelhas toda noite. Encontre e mate o {inimigo}.",
            "O padre da aldeia paga em moedas sujas para sumir com o {inimigo} que ronda o cemitério.",
            "Uma carroça de sal foi atacada na estrada velha. O culpado: um {inimigo}.",
            "Os aldeões juntaram o pouco que têm. Querem a cabeça do {inimigo} na estaca da praça.",
        ],
    },
    {
        "id": "estrada", "nome": "Estrada do Sal", "nivel": 10, "tema": "noite",
        "inimigos": ["Mercenário Rival", "Salteador Montado", "Besteiro Renegado", "Urso das Escarpas",
                     "Cobrador de Pedágio", "Batedor Inimigo"],
        "textos": [
            "A Companhia escolta uma caravana. Um {inimigo} quer o carregamento antes de nós.",
            "Lothar quer a estrada limpa até o vau. Um {inimigo} está no caminho.",
            "Um mercador gordo paga dobrado se o {inimigo} nunca mais aparecer.",
        ],
    },
    {
        "id": "marcha", "nome": "Marcha de Ferro", "nivel": 25, "tema": "arena",
        "inimigos": ["Soldado do Barão Ormund", "Cavaleiro Andante", "Lanceiro Veterano", "Campeão de Duelos",
                     "Sargento de Cerco", "Escudeiro Sanguinário"],
        "textos": [
            "A linha de frente avança ao amanhecer. Derrube o {inimigo} que segura o flanco.",
            "Um {inimigo} desafiou a Companhia para um duelo. Lothar mandou você.",
            "Queimem as tendas de suprimento. Um {inimigo} guarda a entrada.",
        ],
    },
    {
        "id": "corvo-alto", "nome": "Fortaleza de Corvo-Alto", "nivel": 45, "tema": "noite",
        "inimigos": ["Guarda da Muralha", "Cavaleiro Pesado", "Arqueiro da Torre", "Carcereiro",
                     "Engenheiro de Cerco", "Capitão da Guarnição"],
        "textos": [
            "A muralha de Corvo-Alto nunca caiu. Abra caminho pelo {inimigo} no portão leste.",
            "Um túnel sob a fortaleza. Lá embaixo, um {inimigo} espera no escuro.",
            "O cerco já dura semanas. Esta noite, você sobe a escada até o {inimigo}.",
        ],
    },
    {
        "id": "aurelia", "nome": "Corte de Aurélia", "nivel": 70, "tema": "catedral",
        "inimigos": ["Assassino da Corte", "Guarda Real", "Inquisidor", "Cultista do Sol Velado",
                     "Espadachim Mascarado", "Nobre Duelista"],
        "textos": [
            "Na capital, as facas são mais perigosas que as espadas. Um {inimigo} foi pago para te matar.",
            "Alguém na corte quer Lothar morto. O {inimigo} sabe quem.",
            "A Igreja do Sol Velado reza em latim estranho nos porões. Um {inimigo} guarda a porta.",
        ],
    },
    {
        "id": "terras-veladas", "nome": "Terras Veladas", "nivel": NIVEL_ECLIPSE, "tema": "sangue", "eclipse": True,
        "inimigos": ["Velado Menor", "Cão de Carne", "Abominação", "Cavaleiro Oco",
                     "Coro de Ossos", "Arauto do Véu"],
        "textos": [
            "A Marca sangra. Um {inimigo} rasteja para fora da névoa, atraído por você.",
            "Uma vila inteira virou carne e dentes. No centro, um {inimigo}.",
            "Os sinos tocam debaixo da terra. Um {inimigo} reza para algo que responde.",
        ],
    },
]

# Capítulos da história (chefes). "despertar" marca o Eclipse: abre a era dos demônios.
CAPITULOS = [
    # --- Ato I: Sangue e Ferro (a vida de mercenário)
    {"ato": "Ato I · Sangue e Ferro", "nivel": 1, "titulo": "Cinzas de Valmora",
     "intro": "Os saqueadores que queimaram Valmora acampam no moinho velho, bêbados de vinho roubado. "
              "O chefe deles usa o anel do seu pai.",
     "chefe": "Brogan Dente-Podre", "poder": 1.25,
     "fim": "Brogan cai com o anel ainda no dedo. Na estrada, um cavaleiro de capa cinzenta assistiu a tudo. "
            "\"Sobreviveu à primeira batalha\", diz ele. \"O Corvo Cinzento paga em prata.\""},
    {"ato": "Ato I · Sangue e Ferro", "nivel": 5, "titulo": "O Preço da Espada",
     "intro": "Para entrar na Companhia, todo recruta enfrenta o Sargento Vorn no círculo de lama. "
              "Ninguém vence Vorn. A questão é quanto tempo você fica de pé.",
     "chefe": "Sargento Vorn", "poder": 1.3,
     "fim": "Vorn cospe sangue e ri. \"Esse aí fica.\" Do alto da carroça, o Comandante Lothar Vane "
            "anota seu nome num livro de capa negra."},
    {"ato": "Ato I · Sangue e Ferro", "nivel": 10, "titulo": "A Estrada do Sal",
     "intro": "A Mão Vermelha, uma companhia rival, quer o contrato da caravana. Lothar quer a Mão Vermelha "
              "fora do caminho — de preferência, enterrada.",
     "chefe": "Capitão Mão Vermelha", "poder": 1.35,
     "fim": "Lothar te chama à tenda dele pela primeira vez. \"Toda companhia precisa de lâminas diferentes. "
            "Escolha a sua.\" (Você já pode escolher uma classe.)"},
    {"ato": "Ato I · Sangue e Ferro", "nivel": 15, "titulo": "O Cerco de Pedravelha",
     "intro": "Um castelo pequeno, de um senhor pequeno, que deve dinheiro a um barão grande. "
              "O trabalho é simples: abrir o portão.",
     "chefe": "Castelão de Pedravelha", "poder": 1.4,
     "fim": "O castelão se rende de joelhos. Vorn o executa mesmo assim. Lothar não diz nada — "
            "mas você vê o olhar que os dois trocam."},
    {"ato": "Ato I · Sangue e Ferro", "nivel": 20, "titulo": "Os Cães do Barão",
     "intro": "Sir Gareth, o Cão Negro, caça mercenários por esporte para o Barão Ormund. "
              "Esta noite, ele caça o Corvo Cinzento.",
     "chefe": "Sir Gareth, o Cão Negro", "poder": 1.45,
     "fim": "O elmo de Gareth vira troféu na tenda de Lothar. Pela primeira vez, bardos cantam "
            "sobre a Companhia nas tavernas."},
    {"ato": "Ato I · Sangue e Ferro", "nivel": 25, "titulo": "O Senhor da Guerra",
     "intro": "Ulfrik, o Senhor da Guerra do norte, oferece ouro para a Companhia trocar de lado. "
              "Lothar responde mandando você.",
     "chefe": "Ulfrik, Senhor da Guerra", "poder": 1.5,
     "fim": "Com Ulfrik morto, o Barão Aldric manda um mensageiro: quer o Corvo Cinzento na guerra dele. "
            "Lothar sorri como quem já esperava. (Fim do Ato I.)"},
    # --- Ato II: A Coroa Dividida (guerra e cavalaria)
    {"ato": "Ato II · A Coroa Dividida", "nivel": 30, "titulo": "O Torneio de Aurélia",
     "intro": "Para provar o valor da Companhia diante da nobreza, Lothar inscreve você no torneio da capital. "
              "O campeão invicto é Sir Cedric, da Ordem do Lírio Negro.",
     "chefe": "Sir Cedric, Campeão do Lírio", "poder": 1.5,
     "fim": "A multidão grita seu nome. Na tribuna, o Bispo Serafim aplaude devagar, sem tirar os olhos de você. "
            "(Você já pode escolher uma especialização.)"},
    {"ato": "Ato II · A Coroa Dividida", "nivel": 40, "titulo": "A Ponte de Hart",
     "intro": "Dez mil homens de cada lado e uma ponte estreita no meio. Quem segurar a ponte decide a guerra.",
     "chefe": "General Morvan", "poder": 1.55,
     "fim": "O rio corre vermelho por três dias. Aldric dá a Lothar um título de cavaleiro. "
            "Vorn não comemora."},
    {"ato": "Ato II · A Coroa Dividida", "nivel": 50, "titulo": "O Cerco de Corvo-Alto",
     "intro": "A fortaleza que dá nome à Companhia nunca caiu. Na muralha, um gigante de armadura "
              "chamado Torre já matou cem homens.",
     "chefe": "Torre, Guardião da Muralha", "poder": 1.6,
     "fim": "Corvo-Alto cai ao amanhecer. Lothar ergue o estandarte cinzento na torre mais alta "
            "e, pela primeira vez, fala em coroa."},
    {"ato": "Ato II · A Coroa Dividida", "nivel": 60, "titulo": "A Ordem do Lírio Negro",
     "intro": "Os cavaleiros do Lírio Negro juraram que nenhum mercenário sentaria à mesa de um rei. "
              "O Grão-Mestre veio cumprir o juramento pessoalmente.",
     "chefe": "Grão-Mestre Aurel", "poder": 1.65,
     "fim": "O Lírio Negro se dissolve. O Rei de Valdren convida o Corvo Cinzento para a corte. (Fim do Ato II.)"},
    # --- Ato III: Cinzas do Trono (intriga)
    {"ato": "Ato III · Cinzas do Trono", "nivel": 70, "titulo": "Veneno na Corte",
     "intro": "Na corte, ninguém luta de frente. Três capitães da Companhia morreram envenenados em um mês. "
              "O Mestre das Sombras assina com uma pena negra.",
     "chefe": "Mestre das Sombras", "poder": 1.65,
     "fim": "O assassino morre sem revelar quem pagou. Mas no bolso dele há uma moeda com o selo do Sol Velado."},
    {"ato": "Ato III · Cinzas do Trono", "nivel": 80, "titulo": "O Bispo e o Rei",
     "intro": "O Inquisidor Malec acusa Lothar de heresia. A Igreja exige um julgamento por combate.",
     "chefe": "Inquisidor Malec", "poder": 1.7,
     "fim": "Malec cai, mas antes sussurra: \"O Bispo já tem o que precisa. Vocês são o pagamento.\""},
    {"ato": "Ato III · Cinzas do Trono", "nivel": 90, "titulo": "A Traição de Vorn",
     "intro": "Vorn vendeu a Companhia. As portas de Corvo-Alto foram abertas por dentro, e os homens da Igreja "
              "já estão no pátio.",
     "chefe": "Vorn, o Renegado", "poder": 1.75,
     "fim": "Morrendo, Vorn ri: \"Você acha que eu vendi vocês ao Rei? Eu vendi ao que vem depois do Rei.\" "
            "O sol daquele dia nunca chega ao meio-dia. (Fim do Ato III.)"},
    # --- O Eclipse
    {"ato": "O Eclipse", "nivel": NIVEL_ECLIPSE, "titulo": "A Noite Sem Aurora", "despertar": True,
     "intro": "No banquete da vitória, o céu se fecha como uma pálpebra rubra. O Bispo Serafim ergue o cálice "
              "e algo antigo responde. A Companhia inteira é o sacrifício. Seus irmãos são devorados um a um. "
              "Do meio da carne, o Primeiro Velado vem até você.",
     "chefe": "O Primeiro Velado", "poder": 1.9,
     "fim": "Você sobrevive. Não inteiro. No seu peito arde a Marca do Juramento: uma cicatriz que sangra "
            "quando os Velados se aproximam, e que os chama a você toda noite sem lua. "
            "Lothar desapareceu. O Bispo também. A caçada começa agora. (As Terras Veladas foram abertas.)"},
    # --- Ato IV: Caçador de Demônios
    {"ato": "Ato IV · Caçador de Demônios", "nivel": 110, "titulo": "A Catedral Afundada",
     "intro": "A Catedral do Sol Velado afundou no pântano na Noite Sem Aurora. Os sinos ainda tocam lá embaixo.",
     "chefe": "Bispo Serafim, Arauto do Véu", "poder": 2.0,
     "fim": "O Bispo vira cinza, mas a voz continua: \"Eu era só a porta, mercenário. Pergunte ao seu comandante "
            "o que ele viu do outro lado.\" (Continua...)"},
]

TRABALHOS = {
    "coveiro": {"nome": "Coveiro de Valmora", "desc": "Cavar covas para os mortos que não param de chegar.",
                "mult": 1.0, "nivel": 1},
    "escolta": {"nome": "Escolta de Caravana", "desc": "Proteger mercadores de sal na estrada velha.",
                "mult": 1.3, "nivel": 10},
    "cerco": {"nome": "Mercenário de Cerco", "desc": "Cavar trincheiras e segurar escadas na Marcha de Ferro.",
              "mult": 1.7, "nivel": 25},
    "guarda": {"nome": "Guarda da Corte", "desc": "Vigiar nobres que não confiam nem nos próprios filhos.",
               "mult": 2.2, "nivel": 60},
}

NOMES_JOGADORES = [
    "Hrolf", "Mira Sem-Nome", "Aldo o Pálido", "Sigrun", "Tavish", "Corvo Negro", "Brann", "Lyse",
    "Ulric", "Joana Cinza", "Garm", "Edda", "Rurik", "Velkan", "Ingrid", "Osric", "Talia Ferro", "Baldur",
    "Ysolde", "Kaspar", "Nyx", "Morgause", "Dagr", "Wendel",
]

# Loja premium (Mercado Negro). Preços em Lágrimas de Sangue.
PACOTES_LAGRIMAS = [
    {"id": "p50", "qtd": 50, "preco": "R$ 4,90"},
    {"id": "p120", "qtd": 120, "preco": "R$ 9,90", "tag": "+20%"},
    {"id": "p300", "qtd": 300, "preco": "R$ 19,90", "tag": "+50%"},
    {"id": "p800", "qtd": 800, "preco": "R$ 49,90", "tag": "+60%"},
]

# Retratos do jogador (estilo Tanoth): o jogador escolhe uma "pessoa" da galeria.
# Cada pessoa tem imagens por classe e por estágio, que liberam com o nível:
#   web/img/retratos/<pessoa>-recruta.png
#   web/img/retratos/<pessoa>-<classe base>-<estágio>.png   (ex.: corvo-guerreiro-2.png)
# Estágio mostrado = maior estágio liberado pelo nível (só depois de escolher a classe).
# Para crescer o jogo, acrescente um nível em ESTAGIOS_RETRATO e gere as imagens do novo estágio.
ESTAGIOS_RETRATO = [10, 30, 60]
# "ap" = como o desenho em vetor imita a pessoa enquanto a imagem daquele estágio não existe.
# preco 0 = grátis; > 0 = Lágrimas de Sangue (compra única)
RETRATOS = {
    "sobrevivente": {"nome": "O Sobrevivente", "preco": 0,
                     "ap": {"sexo": "m", "pele": "oliva", "cabelo": "curto", "cor_cabelo": "castanho", "barba": "rala", "cicatriz": "olho"}},
    "ruivo": {"nome": "Barba Rubra", "preco": 0,
              "ap": {"sexo": "m", "pele": "clara", "cabelo": "preso", "cor_cabelo": "ruivo", "barba": "cheia", "cicatriz": "nenhuma"}},
    "cinzas": {"nome": "Filho das Cinzas", "preco": 0,
               "ap": {"sexo": "m", "pele": "morena", "cabelo": "coque", "cor_cabelo": "preto", "barba": "nenhuma", "cicatriz": "testa"}},
    "viuva": {"nome": "A Viúva", "preco": 0,
              "ap": {"sexo": "f", "pele": "clara", "cabelo": "longo", "cor_cabelo": "preto", "barba": "nenhuma", "cicatriz": "bochecha", "olhos": "cinza"}},
    "raposa": {"nome": "Raposa", "preco": 0,
               "ap": {"sexo": "f", "pele": "rosada", "cabelo": "coque", "cor_cabelo": "ruivo", "barba": "nenhuma", "cicatriz": "boca"}},
    "geada": {"nome": "Geada", "preco": 0,
              "ap": {"sexo": "f", "pele": "morena", "cabelo": "tranca", "cor_cabelo": "branco", "barba": "nenhuma", "olhos": "ambar"}},
    "lobo": {"nome": "Lobo Velho", "preco": 40,
             "ap": {"sexo": "m", "pele": "oliva", "cabelo": "selvagem", "cor_cabelo": "grisalho", "barba": "trancada", "cicatriz": "olho", "olhos": "ambar"}},
    "corvo": {"nome": "Dama Corvo", "preco": 40,
              "ap": {"sexo": "f", "pele": "cinzenta", "cabelo": "longo", "cor_cabelo": "preto", "barba": "nenhuma", "olhos": "carmesim"}},
}

# Cores e formas do desenho em vetor (usado enquanto faltam imagens)
APARENCIA = {
    "peles": {"clara": "#e6c3a1", "rosada": "#dcae92", "oliva": "#bd8f63", "morena": "#93603f",
              "escura": "#5f3c28", "cinzenta": "#b9b0a6"},
    "olhos": {"castanho": "#6b4226", "azul": "#4f86bf", "verde": "#4f8f4b", "cinza": "#8d979f",
              "ambar": "#d08f2c", "carmesim": "#b3202a"},
    "cores_cabelo": {"preto": "#1d1815", "castanho": "#4b301e", "ruivo": "#8e3b1b", "loiro": "#b8935b",
                     "grisalho": "#7f7b76", "branco": "#ddd8cf"},
}

PREMIUM = {
    "folego": {"nome": "Recarregar Fôlego", "desc": "Fôlego cheio na hora.", "custo": 5},
    "ofertas": {"nome": "Novos Contratos", "desc": "Troca as 3 missões oferecidas.", "custo": 2},
    "bau": {"nome": "Baú do Saque", "desc": "Um item Raro ou melhor do seu nível.", "custo": 15},
    "pacto": {"nome": "Patrono da Companhia (30 dias)", "desc": "+25% de ouro e XP, espera de duelo pela metade.", "custo": 60},
    "mochila": {"nome": "Mochila Maior", "desc": "+5 espaços na mochila.", "custo": 10},
    "duelo": {"nome": "Sede de Sangue", "desc": "Zera o tempo de espera dos duelos.", "custo": 2},
    "loja": {"nome": "Ferreiro Subornado", "desc": "Renova as peças do ferreiro.", "custo": 2},
}
