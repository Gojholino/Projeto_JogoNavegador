"""Dados fixos do jogo: classes, inimigos, itens, história, loja.

Tudo que é "conteúdo" fica aqui, separado das regras (regras.py).
"""

NOME_JOGO = "Juramento de Cinzas"

PROLOGO = (
    "Há três invernos, a Companhia do Corvo Cinzento sitiou Valmora a serviço do Barão Aldric. "
    "Na sétima noite do cerco, o sol não nasceu. O céu se fechou como uma pálpebra rubra, e algo "
    "antigo respondeu às preces do Bispo Serafim, da Igreja do Sol Velado. Seus irmãos de armas "
    "foram devorados um a um, entre risos que não eram humanos.\n\n"
    "Você sobreviveu — mas não inteiro. No seu peito arde a Marca do Juramento: uma cicatriz que "
    "sangra quando os Velados se aproximam e que os chama a você em toda noite sem lua.\n\n"
    "Agora você vende a espada a quem pagar e caça quem a Marca apontar. "
    "Cedo ou tarde, a trilha de sangue levará de volta ao Bispo."
)

ATRIBUTOS = {
    "for": {"nome": "Força", "desc": "Dano físico."},
    "agi": {"nome": "Agilidade", "desc": "Esquiva e acerto crítico."},
    "vig": {"nome": "Vigor", "desc": "Pontos de vida."},
    "von": {"nome": "Vontade", "desc": "Magia, cura e resistência mágica."},
}

CLASSES = {
    "mercenario": {
        "nome": "Mercenário",
        "desc": "Veterano do Corvo Cinzento. Aguenta pancada e devolve em dobro.",
        "base": {"for": 9, "agi": 4, "vig": 8, "von": 3},
        "roteiro": ["ataque", "ataque", "pesado", "defesa", "furia", "ataque"],
    },
    "cacador": {
        "nome": "Caçador de Bruxas",
        "desc": "Rápido e frio. Vive de esquivas, críticos e paciência.",
        "base": {"for": 6, "agi": 9, "vig": 6, "von": 3},
        "roteiro": ["ataque", "esquiva", "ataque", "pesado", "furia", "ataque"],
    },
    "herege": {
        "nome": "Herege",
        "desc": "Roubou rituais da própria Igreja. Queima o que não pode cortar.",
        "base": {"for": 3, "agi": 5, "vig": 6, "von": 10},
        "roteiro": ["magia", "ataque", "magia", "cura", "magia", "ataque"],
    },
}

# Ações do roteiro de combate automático (missões e duelos offline).
ACOES = {
    "ataque": {"nome": "Ataque", "desc": "Golpe padrão, confiável."},
    "pesado": {"nome": "Golpe Pesado", "desc": "170% de dano e quebra a Defesa Absoluta, mas é evitado pela Esquiva."},
    "defesa": {"nome": "Defesa Absoluta", "desc": "Quase anula Ataque e Fúria e revida 50%. Vulnerável ao Golpe Pesado."},
    "esquiva": {"nome": "Esquiva", "desc": "Evita o Golpe Pesado e contra-ataca. 50% de evitar Ataque. Inútil contra Magia."},
    "magia": {"nome": "Fogo Negro", "desc": "Dano por Vontade, ignora armadura e esquiva. Não pode repetir em rounds seguidos."},
    "cura": {"nome": "Sangue Ritual", "desc": "Cura 15% da vida + Vontade. Máx. 2 por luta (depois vira Defesa)."},
    "furia": {"nome": "Fúria da Marca", "desc": "230% de dano, 1x por luta, só a partir do round 3. Você recebe +25% de dano nesse round."},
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
                                       "Falcione", "Mangual", "Cutelo de Carrasco", "Lança Partida"]},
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
    "raro": [" Sangrento", " do Carrasco", " dos Enforcados"],
    "epico": [" da Noite Sem Aurora", " do Último Cerco", " da Pálpebra Rubra"],
    "amaldicoado": [" que Sussurra", " do Juramento Quebrado", " Faminto"],
}

CONSUMIVEIS = {
    "pocao": {"nome": "Poção de Sangue", "desc": "Arena: cura 30% da vida.", "preco": 40},
    "fumaca": {"nome": "Bomba de Fumaça", "desc": "Arena: 60% de chance de evitar o golpe do round.", "preco": 60},
    "oleo": {"nome": "Óleo Incendiário", "desc": "Arena: +50% de dano no round e o bloqueio só reduz metade.", "preco": 60},
}

REGIOES = [
    {
        "nome": "Vale de Valmora", "nivel": 1,
        "inimigos": ["Saqueador Faminto", "Lobo Carniceiro", "Cultista do Sol Velado", "Cão Devorador",
                     "Soldado Possuído", "Desertor Enlouquecido"],
        "textos": [
            "Um moleiro implora: algo arrasta as ovelhas para a mata toda noite. Encontre e mate o {inimigo}.",
            "Um padre de aldeia oferece moedas sujas para silenciar o {inimigo} que ronda o cemitério.",
            "Uma caravana de sal foi atacada na estrada velha. O culpado: um {inimigo}.",
            "A Marca arde perto do poço seco. Lá embaixo, um {inimigo} espera.",
        ],
    },
    {
        "nome": "Floresta dos Enforcados", "nivel": 6,
        "inimigos": ["Enforcado Errante", "Bruxa do Pântano", "Troll de Lama", "Caçador de Peles",
                     "Matilha de Carniça", "Monge Sem Olhos"],
        "textos": [
            "As cordas nas árvores rangem sem vento. Um {inimigo} desceu de uma delas.",
            "Lenhadores pagam por proteção. Um {inimigo} matou três deles ontem.",
            "Uma menina sumiu perto do pântano. Rastros levam até um {inimigo}.",
        ],
    },
    {
        "nome": "Catedral Afundada", "nivel": 11,
        "inimigos": ["Inquisidor Caído", "Abominação de Carne", "Arauto do Véu", "Gárgula Viva",
                     "Coro de Ossos", "Cavaleiro Velado"],
        "textos": [
            "Os sinos tocam debaixo da terra. Na nave alagada, um {inimigo} reza para algo que responde.",
            "Um relicário roubado está com um {inimigo}. A Igreja paga bem — e não faz perguntas.",
        ],
    },
]

CAPITULOS = [
    {
        "nivel": 1, "titulo": "O Moinho Queimado",
        "intro": "O moinho de Valmora ainda gira, mesmo sem vento. Lá dentro, o velho moleiro mói algo que não é trigo. "
                 "A Marca sangra assim que você cruza a porta.",
        "chefe": "Mestre-Moleiro Possuído", "poder": 1.25,
        "fim": "Entre as engrenagens, um símbolo do Sol Velado, gravado a faca. Alguém está alimentando os Velados de propósito.",
    },
    {
        "nivel": 3, "titulo": "Os Cães do Barão",
        "intro": "Os soldados do Barão Aldric caçam sobreviventes do cerco. Quem os lidera é Vorn — "
                 "seu antigo sargento no Corvo Cinzento. Ele também carrega uma marca. A dele não sangra.",
        "chefe": "Capitão Vorn, o Renegado", "poder": 1.35,
        "fim": "Morrendo, Vorn ri: \"Você acha que sobreviveu por sorte? O Bispo deixou você viver. Você é a isca.\"",
    },
    {
        "nivel": 5, "titulo": "A Vila que Não Dorme",
        "intro": "Em Corvinha ninguém dorme há quarenta dias. Os aldeões encaram o nada e murmuram uma canção de ninar. "
                 "No campanário, algo enorme bate asas de pó.",
        "chefe": "A Mãe das Mariposas", "poder": 1.45,
        "fim": "Quando ela cai, a vila inteira desaba em sono. Alguns nunca acordam. Os que acordam lembram de um nome: Serafim.",
    },
    {
        "nivel": 7, "titulo": "Floresta dos Enforcados",
        "intro": "Cada árvore tem um corpo. Cada corpo vira a cabeça quando você passa. No centro, montado num cavalo "
                 "sem pele, um cavaleiro de armadura vazia guarda o caminho para a Catedral.",
        "chefe": "Cavaleiro Oco", "poder": 1.55,
        "fim": "A armadura cai vazia. No elmo, o brasão do Corvo Cinzento. Era um de vocês.",
    },
    {
        "nivel": 10, "titulo": "Portões da Catedral Afundada",
        "intro": "A Catedral do Sol Velado afundou no pântano na Noite Sem Aurora. Os sinos ainda tocam lá embaixo. "
                 "O Bispo Serafim espera no altar, sorrindo como se fossem velhos amigos.",
        "chefe": "Bispo Serafim, Arauto do Véu", "poder": 1.7,
        "fim": "O corpo do Bispo se desfaz em cinzas — mas a voz continua: \"Eu era só a porta, mercenário.\" "
               "A Marca nunca ardeu tanto. (Fim do Ato I do protótipo.)",
    },
]

TRABALHOS = {
    "coveiro": {"nome": "Coveiro de Valmora", "desc": "Cavar covas para os mortos que não param de chegar.",
                "mult": 1.0, "nivel": 1},
    "escolta": {"nome": "Escolta de Caravana", "desc": "Proteger mercadores de sal na estrada velha.",
                "mult": 1.3, "nivel": 3},
    "cerco": {"nome": "Mercenário de Cerco", "desc": "Vender a espada aos barões em guerra.",
              "mult": 1.7, "nivel": 6},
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

PREMIUM = {
    "folego": {"nome": "Recarregar Fôlego", "desc": "Fôlego cheio na hora.", "custo": 5},
    "ofertas": {"nome": "Novos Contratos", "desc": "Troca as 3 missões oferecidas.", "custo": 2},
    "bau": {"nome": "Baú do Sacrifício", "desc": "Um item Raro ou melhor do seu nível.", "custo": 15},
    "pacto": {"nome": "Pacto Sombrio (30 dias)", "desc": "+25% de ouro e XP, cooldown de duelo pela metade.", "custo": 60},
    "mochila": {"nome": "Mochila Maior", "desc": "+5 espaços na mochila.", "custo": 10},
    "duelo": {"nome": "Sede de Sangue", "desc": "Zera o tempo de espera dos duelos.", "custo": 2},
    "loja": {"nome": "Ferreiro Subornado", "desc": "Renova as peças do ferreiro.", "custo": 2},
}
