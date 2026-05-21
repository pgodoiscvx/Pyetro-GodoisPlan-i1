import { YearCurriculum } from "../types";

export const CURRICULUM: YearCurriculum[] = [
  {
    year: 1,
    subjects: [
      {
        id: "mat-1",
        name: "Matemática I",
        category: "Exatas",
        icon: "Calculator",
        color: "from-blue-500 to-indigo-600",
        topics: [
          {
            id: "mat-1-1",
            title: "Conjuntos Numéricos e Relações",
            duration: "25 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // placeholder for demo video player
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "1080p Ultra-Low Latency", "720p Mobile-Eco", "480p Safe-Bound"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/mat-conjuntos.pdf",
            description: "Estudo detalhado de conjuntos numéricos (N, Z, Q, I, R), suas propriedades, intervalos reais e operações fundamentais.",
            slides: [
              {
                page: 1,
                title: "Introdução à Teoria de Conjuntos",
                content: "A teoria dos conjuntos foi formulada por Georg Cantor no final do século XIX. Um conjunto é simplesmente uma coleção de elementos bem definidos. No Ensino Médio, começamos entendendo os símbolos de pertinência (∈ e ∉) e as principais formas de representação: por extensão, por compressão ou por diagramas de Venn."
              },
              {
                page: 2,
                title: "Tipos de Conjuntos Numéricos",
                content: "Naturais (N): {0, 1, 2, ...}\nInteiros (Z): {..., -2, -1, 0, 1, 2, ...}\nRacionais (Q): expressos como a/b com b != 0.\nIrracionais (I): dízimas não-periódicas (ex: pi, raiz de 2).\nReais (R): a união de todos os racionais e irracionais."
              },
              {
                page: 3,
                title: "Operações com Conjuntos",
                content: "União (A ∪ B): conjunto composto por todos os elementos de A ou B.\nIntersecção (A ∩ B): elementos que pertencem simultaneamente a A e B.\nDiferença (A - B): elementos que estão em A, mas não estão em B.\nComplementar: Subtração do conjunto no contexto do universo U."
              }
            ]
          },
          {
            id: "mat-1-2",
            title: "Funções de 1º Grau (Funções Afins)",
            duration: "30 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/movie.mp4",
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "1080p Ultra-Low Latency", "720p Mobile-Eco"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/mat-funcao-1grau.pdf",
            description: "Entendendo o comportamento de f(x) = ax + b, taxas de variação, gráficos cartesianos e aplicações no cotidiano.",
            slides: [
              {
                page: 1,
                title: "Estrutura da Função Afim",
                content: "Uma função real é dita afim ou de 1º grau se existem constantes reais 'a' e 'b' tais que f(x) = ax + b, com 'a' diferente de zero. O coeficiente 'a' representa o coeficiente angular (taxa de variação), e 'b' o coeficiente linear (intercepto com o eixo y)."
              },
              {
                page: 2,
                title: "Análise Gráfica",
                content: "Se a > 0, a função é estritamente crescente. Se a < 0, a função é decrescente.\nO ponto onde a reta intercepta o eixo x é chamado de Zero da Função, calculado quando f(x) = 0. Graficamente, x = -b/a."
              }
            ]
          }
        ]
      },
      {
        id: "fis-1",
        name: "Física I",
        category: "Exatas",
        icon: "Orbit",
        color: "from-[#38bdf8] to-blue-500",
        topics: [
          {
            id: "fis-1-1",
            title: "Mecânica: Cinemática Vetorial",
            duration: "20 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "1080p Ultra-Low Latency", "720p Mobile-Eco"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/fis-cinematica.pdf",
            description: "Deslocamento, velocidade e aceleração vetoriais, velocidade relativa e análise de gráficos de movimento.",
            slides: [
              {
                page: 1,
                title: "Conceitos Básicos de Movimento",
                content: "Um corpo está em movimento em relação a um referencial se sua posição espacial varia com o tempo. Na Mecânica I, desconsideramos as dimensões volumétricas (ponto material). Revisitaremos velocidade média (Vm = Δs/Δt) e aceleração."
              },
              {
                page: 2,
                title: "Vetores na Cinemática",
                content: "Diferente de grandezas escalares (tempo, massa), grandezas vetoriais exigem módulo, direção e sentido. A velocidade vetorial instantânea aponta sempre tangente à trajetória curva e no sentido do movimento do móvel."
              }
            ]
          },
          {
            id: "fis-1-2",
            title: "Leis de Newton no Cotidiano",
            duration: "32 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/movie.mp4",
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "1080p Ultra-Low Latency", "720p Mobile-Eco"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/fis-newton.pdf",
            description: "Inércia, Princípio Fundamental da Dinâmica, Ação e Reação e a aplicação prática dessas leis em polias e planos inclinados.",
            slides: [
              {
                page: 1,
                title: "A Revolução do Movimento",
                content: "Isaac Newton em sua clássica obra 'Philosophiae Naturalis Principia Mathematica' condensou o entendimento da dinâmica clássica em três postulados que determinam o comportamento mecânico macroscópico do universo."
              },
              {
                page: 2,
                title: "As Três Leis de Newton",
                content: "1ª Lei (Inércia): Um objeto tende a resistir a mudanças em seu estado de repouso ou movimento uniforme.\n2ª Lei (F = m.a): A aceleração é proporcional à força resultante exercida sobre a massa.\n3ª Lei (Ação e Reação): Para toda ação, há uma reação de igual módulo e direção, mas oposta em sentido."
              }
            ]
          }
        ]
      },
      {
        id: "quim-1",
        name: "Química I",
        category: "Exatas",
        icon: "FlaskConical",
        color: "from-emerald-500 to-teal-600",
        topics: [
          {
            id: "quim-1-1",
            title: "Modelos Atômicos e Evolução",
            duration: "25 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "1080p Ultra-Low Latency", "720p Mobile-Eco"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/quim-atomos.pdf",
            description: "A linha do tempo atômica: Dalton, Thomson, Rutherford, Bohr e os primórdios do modelo orbital quântico.",
            slides: [
              {
                page: 1,
                title: "Evolução da Estrutura Atômica",
                content: "Dalton (Bola de Bilhar): Átomo indivisível.\nThomson (Pudim de Passas): Descoberta do elétron, átomo neutro incrustado de cargas negativas.\nRutherford (Planetário): Núcleo denso e eletrosfera espaçosa.\nBohr (Níveis de energia quantizados): Elétrons saltam de nível com absorção ou emissão de fótons."
              }
            ]
          }
        ]
      },
      {
        id: "bio-1",
        name: "Biologia I",
        category: "Biológicas",
        icon: "Dna",
        color: "from-green-500 to-emerald-600",
        topics: [
          {
            id: "bio-1-1",
            title: "Citologia: Organelas Celulares",
            duration: "30 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "1080p Ultra-Low Latency", "720p Mobile-Eco"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/bio-citologia.pdf",
            description: "Diferenciação celular de procariontes e eucariontes. Papel da mitocôndria, ribossomo, complexo de golgi e retículo.",
            slides: [
              {
                page: 1,
                title: "A Unidade Vital",
                content: "A teoria celular afirma que todos os seres vivos são compostos por células. Distinguimos procariontes (sem envoltório nuclear, ex: bactérias) de eucariontes (com carioteca delimitando o material genético)."
              },
              {
                page: 2,
                title: "Funções Organelares",
                content: "Mitocôndrias: Respiração celular (ATP).\nRibossomos: Síntese proteica.\nComplexo de Golgi: Empacotamento e secreção.\nLisossomos: Digestão intracelular de macromoléculas."
              }
            ]
          }
        ]
      },
      {
        id: "hist-1",
        name: "História I",
        category: "Humanas",
        icon: "Compass",
        color: "from-amber-600 to-red-600",
        topics: [
          {
            id: "hist-1-1",
            title: "Grécia Antiga: Democracia e Polis",
            duration: "18 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "1080p Ultra-Low Latency"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/hist-grecia.pdf",
            description: "O florescer de Atenas e Esparta, as guerras médicas e a formação da cidadania ocidental.",
            slides: [
              {
                page: 1,
                title: "A Organização da Polis",
                content: "A Hélade era dividida em cidades-estado (polis) autônomas. Esparta cultivava uma sociedade estratificada militante, enquanto Atenas desenvolveu em 508 a.C. a democracia direta sob reformas de Clístenes."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    year: 2,
    subjects: [
      {
        id: "mat-2",
        name: "Matemática II",
        category: "Exatas",
        icon: "Calculator",
        color: "from-blue-500 to-indigo-600",
        topics: [
          {
            id: "mat-2-1",
            title: "Trigonometria na Circunferência",
            duration: "28 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "1080p Ultra-Low Latency", "720p Mobile-Eco"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/mat-trig.pdf",
            description: "Círculo trigonométrico, funções Seno e Cosseno, identidades fundamentais e redução ao primeiro quadrante.",
            slides: [
              {
                page: 1,
                title: "Círculo Trigonométrico de Raio Unitário",
                content: "O círculo trigonométrico é posicionado na origem planar cartográfica (0,0) com raio de comprimento r=1. Os eixos cartesianos horizontal (x) representam valores de cosseno, enquanto o vertical (y) corresponde a senos astronômicos."
              }
            ]
          }
        ]
      },
      {
        id: "fis-2",
        name: "Física II",
        category: "Exatas",
        icon: "Orbit",
        color: "from-[#38bdf8] to-blue-500",
        topics: [
          {
            id: "fis-2-1",
            title: "Termologia: Escalas e Gases",
            duration: "24 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "1080p Ultra-Low Latency", "720p Mobile-Eco"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/fis-termo.pdf",
            description: "Calor vs Temperatura, transferência térmica acoplada e a equação de Clapeyron para gases ideais.",
            slides: [
              {
                page: 1,
                title: "Calorimetria e Temperatura",
                content: "A temperatura mede o grau de agitação molecular interna das partículas. Calor é o trânsito de energia térmica de um objeto com maior temperatura para outro com menor escala térmica."
              }
            ]
          }
        ]
      },
      {
        id: "lit-2",
        name: "Literatura II",
        category: "Linguagens",
        icon: "BookOpen",
        color: "from-pink-500 to-purple-600",
        topics: [
          {
            id: "lit-2-1",
            title: "O Romantismo e as Três Gerações",
            duration: "22 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/movie.mp4",
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "720p Mobile-Eco"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/lit-romantismo.pdf",
            description: "Análise da estética romântica no Brasil: do nacionalismo indianista à poesia lírica ultra-romântica de Álvares de Azevedo e o cunho social de Castro Alves.",
            slides: [
              {
                page: 1,
                title: "Contexto Romântico no Brasil",
                content: "Impulsionado pela Independência de 1822, o Romantismo precisava criar uma identidade lírica brasileira autônoma. O herói literário eleito foi o indígena selvagem primitivo (indianismo)."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    year: 3,
    subjects: [
      {
        id: "mat-3",
        name: "Matemática III",
        category: "Exatas",
        icon: "Calculator",
        color: "from-blue-500 to-indigo-600",
        topics: [
          {
            id: "mat-3-1",
            title: "Geometria Espacial de Posição e Sólidos",
            duration: "30 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "1080p Ultra-Low Latency", "720p Mobile-Eco"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/mat-geo-espacial.pdf",
            description: "Áreas e volumes de Prismas, Pirâmides, Cilindros, Cones e Esferas em questões clássicas do ENEM.",
            slides: [
              {
                page: 1,
                title: "Perspectiva Tridimensional dos Prismas",
                content: "Prismas constituem poliedros que possuem duas bases paralelas e congruentes unidas por faces laterais retangulares. A área de superfície se dá pela soma das faces, enquanto o volume traduz o espaço: V = Ab * h."
              }
            ]
          }
        ]
      },
      {
        id: "fis-3",
        name: "Física III",
        category: "Exatas",
        icon: "Orbit",
        color: "from-[#38bdf8] to-blue-500",
        topics: [
          {
            id: "fis-3-1",
            title: "Eletrodinâmica: Circuitos de Corrente",
            duration: "35 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/movie.mp4",
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "1080p Ultra-Low Latency", "720p Mobile-Eco", "480p Safe-Bound"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/fis-eletrodinamica.pdf",
            description: "Corrente elétrica, resistência (1ª e 2ª leis de Ohm), resistores em série e paralelo, e potência elétrica consumida.",
            slides: [
              {
                page: 1,
                title: "Corrente Elétrica e Leis de Ohm",
                content: "A corrente elétrica (I) descreve o fluxo ordenado de elétrons livres quando se estabelece uma d.d.p num condutor metálico. A resistência elétrica (R) opõe resistência a esse movimento livre de cargas."
              },
              {
                page: 2,
                title: "Associação de Resistores",
                content: "Associação em Série: Req = R1 + R2 + ... + Rn (a corrente é constante em todos, a d.d.p se divide).\nAssociação em Paralelo: 1/Req = 1/R1 + 1/R2 + ... + 1/Rn (a d.d.p é idêntica, a corrente total se divide)."
              }
            ]
          }
        ]
      },
      {
        id: "quim-3",
        name: "Química III",
        category: "Exatas",
        icon: "FlaskConical",
        color: "from-emerald-500 to-teal-600",
        topics: [
          {
            id: "quim-3-1",
            title: "Química Orgânica: Funções Oxigenadas",
            duration: "26 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "1080p Ultra-Low Latency"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/quim-org-oxigenadas.pdf",
            description: "Identificação, nomenclatura IUPAC e propriedades físicas de Álcoois, Fenóis, Aldeídos, Cetonas e Ácidos Carboxílicos.",
            slides: [
              {
                page: 1,
                title: "Introdução à Nomenclatura Carbônica",
                content: "Álcoois: Hidroxila ligada a carbono saturado (-OH). Sufixo '-ol'.\nAldeídos: Carbonila terminal. Sufixo '-al'.\nCetonas: Carbonila intermediária. Sufixo '-ona'.\nÁcido Carboxílico: Presença de carboxila terminal (-COOH). Sufixo '-oico'."
              }
            ]
          }
        ]
      },
      {
        id: "bio-3",
        name: "Biologia III",
        category: "Biológicas",
        icon: "Dna",
        color: "from-green-500 to-emerald-600",
        topics: [
          {
            id: "bio-3-1",
            title: "Ecologia: Fluxo de Energia",
            duration: "22 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "1080p Ultra-Low Latency", "720p Mobile-Eco"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/bio-ecologia.pdf",
            description: "Pirâmides ecológicas, produtores, consumidores primários/secundários, decompositores e biomassa residual.",
            slides: [
              {
                page: 1,
                title: "Níveis de Organização Tróficos",
                content: "Produtores convertem energia luminosa solar em energia química (fotossíntese). Consumidores herdam essa matéria acumulada de forma decrescente: o fluxo energético em ecossistemas é UNIDIRECIONAL."
              }
            ]
          }
        ]
      },
      {
        id: "hist-3",
        name: "História III",
        category: "Humanas",
        icon: "Compass",
        color: "from-amber-600 to-red-600",
        topics: [
          {
            id: "hist-3-1",
            title: "A Guerra Fria e a Nova Ordem Mundial",
            duration: "25 min",
            completed: false,
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            stitchQualityOptions: ["Auto (Optimized by Stitch)", "1080p Ultra-Low Latency", "720p Mobile-Eco"],
            selectedQuality: "Auto (Optimized by Stitch)",
            pdfUrl: "/assets/docs/hist-guerra-fria.pdf",
            description: "O embate bipolar EUA vs URSS, corrida espacial, crises mundiais de alcance termonuclear e a queda do muro de Berlim.",
            slides: [
              {
                page: 1,
                title: "Bipolarização Global",
                content: "Subsequente ao término da Segunda Guerra Mundial (outubro/1945), o planeta viu-se fragmentado ideologicamente entre a hegemonia capitalista liderada pelos Estados Unidos (via Tratado OTAN) e hegemonia socialista tutelada pela URSS (Pacto de Varsóvia)."
              }
            ]
          }
        ]
      }
    ]
  }
];
