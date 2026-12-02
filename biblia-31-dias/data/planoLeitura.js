// Cronograma da jornada. Conferir com: npm run verificar
const planoLeitura = [
  {
    "dia": 1,
    "titulo": "Origens: criação, queda e dilúvio",
    "capitulos": 39,
    "leituras": [
      {
        "id": "dia-1-leitura-1",
        "referencia": "Gênesis 1–11"
      },
      {
        "id": "dia-1-leitura-2",
        "referencia": "Jó 1–28"
      }
    ]
  },
  {
    "dia": 2,
    "titulo": "Jó e os patriarcas",
    "capitulos": 39,
    "leituras": [
      {
        "id": "dia-2-leitura-1",
        "referencia": "Jó 29–42"
      },
      {
        "id": "dia-2-leitura-2",
        "referencia": "Gênesis 12–36"
      }
    ]
  },
  {
    "dia": 3,
    "titulo": "José e a libertação do Egito",
    "capitulos": 38,
    "leituras": [
      {
        "id": "dia-3-leitura-1",
        "referencia": "Gênesis 37–50"
      },
      {
        "id": "dia-3-leitura-2",
        "referencia": "Êxodo 1–24"
      }
    ]
  },
  {
    "dia": 4,
    "titulo": "O tabernáculo e a Lei",
    "capitulos": 38,
    "leituras": [
      {
        "id": "dia-4-leitura-1",
        "referencia": "Êxodo 25–40"
      },
      {
        "id": "dia-4-leitura-2",
        "referencia": "Levítico 1–22"
      }
    ]
  },
  {
    "dia": 5,
    "titulo": "A caminhada pelo deserto",
    "capitulos": 41,
    "leituras": [
      {
        "id": "dia-5-leitura-1",
        "referencia": "Levítico 23–27"
      },
      {
        "id": "dia-5-leitura-2",
        "referencia": "Números 1–36"
      }
    ]
  },
  {
    "dia": 6,
    "titulo": "Moisés e a travessia do Jordão",
    "capitulos": 39,
    "leituras": [
      {
        "id": "dia-6-leitura-1",
        "referencia": "Deuteronômio 1–34"
      },
      {
        "id": "dia-6-leitura-2",
        "referencia": "Salmos 90"
      },
      {
        "id": "dia-6-leitura-3",
        "referencia": "Josué 1–4"
      }
    ]
  },
  {
    "dia": 7,
    "titulo": "Conquista da terra e juízes",
    "capitulos": 41,
    "leituras": [
      {
        "id": "dia-7-leitura-1",
        "referencia": "Josué 5–24"
      },
      {
        "id": "dia-7-leitura-2",
        "referencia": "Juízes 1–21"
      }
    ]
  },
  {
    "dia": 8,
    "titulo": "Samuel, Saul e a fuga de Davi",
    "capitulos": 36,
    "leituras": [
      {
        "id": "dia-8-leitura-1",
        "referencia": "Rute 1–4"
      },
      {
        "id": "dia-8-leitura-2",
        "referencia": "1 Samuel 1–24"
      },
      {
        "id": "dia-8-leitura-3",
        "referencia": "Salmos 7, 34, 52, 54, 56, 57, 59, 142"
      }
    ]
  },
  {
    "dia": 9,
    "titulo": "Davi, rei de Israel",
    "capitulos": 37,
    "leituras": [
      {
        "id": "dia-9-leitura-1",
        "referencia": "1 Samuel 25–31"
      },
      {
        "id": "dia-9-leitura-2",
        "referencia": "2 Samuel 1–24"
      },
      {
        "id": "dia-9-leitura-3",
        "referencia": "Salmos 3, 18, 32, 51, 60, 63"
      }
    ]
  },
  {
    "dia": 10,
    "titulo": "Davi e a adoração em Jerusalém",
    "capitulos": 38,
    "leituras": [
      {
        "id": "dia-10-leitura-1",
        "referencia": "1 Crônicas 1–29"
      },
      {
        "id": "dia-10-leitura-2",
        "referencia": "Salmos 24, 29, 30, 68, 96, 101, 105, 106, 132"
      }
    ]
  },
  {
    "dia": 11,
    "titulo": "Salmos de louvor, lamento e confiança",
    "capitulos": 42,
    "leituras": [
      {
        "id": "dia-11-leitura-1",
        "referencia": "Salmos 1, 2, 4–6, 8–17, 19–23, 25–28, 31, 33, 35–41, 53, 55, 58, 61, 62, 64, 65, 69, 70"
      }
    ]
  },
  {
    "dia": 12,
    "titulo": "Salomão: o reino, o amor e a sabedoria",
    "capitulos": 42,
    "leituras": [
      {
        "id": "dia-12-leitura-1",
        "referencia": "1 Reis 1–11"
      },
      {
        "id": "dia-12-leitura-2",
        "referencia": "2 Crônicas 1–9"
      },
      {
        "id": "dia-12-leitura-3",
        "referencia": "Salmos 72, 127"
      },
      {
        "id": "dia-12-leitura-4",
        "referencia": "Cântico dos Cânticos 1–8"
      },
      {
        "id": "dia-12-leitura-5",
        "referencia": "Eclesiastes 1–12"
      }
    ]
  },
  {
    "dia": 13,
    "titulo": "Provérbios e a divisão do reino",
    "capitulos": 37,
    "leituras": [
      {
        "id": "dia-13-leitura-1",
        "referencia": "Provérbios 1–31"
      },
      {
        "id": "dia-13-leitura-2",
        "referencia": "1 Reis 12–14"
      },
      {
        "id": "dia-13-leitura-3",
        "referencia": "2 Crônicas 10–12"
      }
    ]
  },
  {
    "dia": 14,
    "titulo": "Reis de Israel e Judá: Elias e Eliseu",
    "capitulos": 38,
    "leituras": [
      {
        "id": "dia-14-leitura-1",
        "referencia": "1 Reis 15–22"
      },
      {
        "id": "dia-14-leitura-2",
        "referencia": "2 Crônicas 13–20"
      },
      {
        "id": "dia-14-leitura-3",
        "referencia": "2 Reis 1–10"
      },
      {
        "id": "dia-14-leitura-4",
        "referencia": "Salmos 42–50, 66, 67, 71"
      }
    ]
  },
  {
    "dia": 15,
    "titulo": "Profetas do reino do norte",
    "capitulos": 39,
    "leituras": [
      {
        "id": "dia-15-leitura-1",
        "referencia": "2 Reis 11–14"
      },
      {
        "id": "dia-15-leitura-2",
        "referencia": "2 Crônicas 21–25"
      },
      {
        "id": "dia-15-leitura-3",
        "referencia": "Joel 1–3"
      },
      {
        "id": "dia-15-leitura-4",
        "referencia": "Jonas 1–4"
      },
      {
        "id": "dia-15-leitura-5",
        "referencia": "Amós 1–9"
      },
      {
        "id": "dia-15-leitura-6",
        "referencia": "Oseias 1–14"
      }
    ]
  },
  {
    "dia": 16,
    "titulo": "Isaías: o Santo de Israel",
    "capitulos": 41,
    "leituras": [
      {
        "id": "dia-16-leitura-1",
        "referencia": "2 Reis 15–17"
      },
      {
        "id": "dia-16-leitura-2",
        "referencia": "2 Crônicas 26–28"
      },
      {
        "id": "dia-16-leitura-3",
        "referencia": "Isaías 1–35"
      }
    ]
  },
  {
    "dia": 17,
    "titulo": "Ezequias e a esperança de Isaías",
    "capitulos": 45,
    "leituras": [
      {
        "id": "dia-17-leitura-1",
        "referencia": "2 Reis 18–20"
      },
      {
        "id": "dia-17-leitura-2",
        "referencia": "2 Crônicas 29–32"
      },
      {
        "id": "dia-17-leitura-3",
        "referencia": "Isaías 36–66"
      },
      {
        "id": "dia-17-leitura-4",
        "referencia": "Miqueias 1–7"
      }
    ]
  },
  {
    "dia": 18,
    "titulo": "Josias e o chamado de Jeremias",
    "capitulos": 37,
    "leituras": [
      {
        "id": "dia-18-leitura-1",
        "referencia": "2 Reis 21–23"
      },
      {
        "id": "dia-18-leitura-2",
        "referencia": "2 Crônicas 33–35"
      },
      {
        "id": "dia-18-leitura-3",
        "referencia": "Naum 1–3"
      },
      {
        "id": "dia-18-leitura-4",
        "referencia": "Sofonias 1–3"
      },
      {
        "id": "dia-18-leitura-5",
        "referencia": "Jeremias 1–25"
      }
    ]
  },
  {
    "dia": 19,
    "titulo": "A queda de Jerusalém",
    "capitulos": 39,
    "leituras": [
      {
        "id": "dia-19-leitura-1",
        "referencia": "2 Reis 24, 25"
      },
      {
        "id": "dia-19-leitura-2",
        "referencia": "2 Crônicas 36"
      },
      {
        "id": "dia-19-leitura-3",
        "referencia": "Habacuque 1–3"
      },
      {
        "id": "dia-19-leitura-4",
        "referencia": "Jeremias 26–52"
      },
      {
        "id": "dia-19-leitura-5",
        "referencia": "Lamentações 1–5"
      },
      {
        "id": "dia-19-leitura-6",
        "referencia": "Obadias 1"
      }
    ]
  },
  {
    "dia": 20,
    "titulo": "No exílio: Ezequiel e Daniel (1)",
    "capitulos": 37,
    "leituras": [
      {
        "id": "dia-20-leitura-1",
        "referencia": "Ezequiel 1–24"
      },
      {
        "id": "dia-20-leitura-2",
        "referencia": "Daniel 1–6"
      },
      {
        "id": "dia-20-leitura-3",
        "referencia": "Salmos 137"
      },
      {
        "id": "dia-20-leitura-4",
        "referencia": "Salmos 94, 95, 97–100"
      }
    ]
  },
  {
    "dia": 21,
    "titulo": "No exílio: Ezequiel e Daniel (2)",
    "capitulos": 36,
    "leituras": [
      {
        "id": "dia-21-leitura-1",
        "referencia": "Ezequiel 25–48"
      },
      {
        "id": "dia-21-leitura-2",
        "referencia": "Daniel 7–12"
      },
      {
        "id": "dia-21-leitura-3",
        "referencia": "Salmos 91–93, 102–104"
      }
    ]
  },
  {
    "dia": 22,
    "titulo": "O retorno e o templo reconstruído",
    "capitulos": 39,
    "leituras": [
      {
        "id": "dia-22-leitura-1",
        "referencia": "Esdras 1–6"
      },
      {
        "id": "dia-22-leitura-2",
        "referencia": "Ageu 1, 2"
      },
      {
        "id": "dia-22-leitura-3",
        "referencia": "Zacarias 1–14"
      },
      {
        "id": "dia-22-leitura-4",
        "referencia": "Salmos 73–89"
      }
    ]
  },
  {
    "dia": 23,
    "titulo": "Ester, Esdras e Neemias",
    "capitulos": 40,
    "leituras": [
      {
        "id": "dia-23-leitura-1",
        "referencia": "Ester 1–10"
      },
      {
        "id": "dia-23-leitura-2",
        "referencia": "Esdras 7–10"
      },
      {
        "id": "dia-23-leitura-3",
        "referencia": "Neemias 1–13"
      },
      {
        "id": "dia-23-leitura-4",
        "referencia": "Salmos 107–119"
      }
    ]
  },
  {
    "dia": 24,
    "titulo": "Malaquias e os Salmos de louvor",
    "capitulos": 31,
    "leituras": [
      {
        "id": "dia-24-leitura-1",
        "referencia": "Malaquias 1–4"
      },
      {
        "id": "dia-24-leitura-2",
        "referencia": "Salmos 120–126, 128–131, 133–136, 138–141, 143–150"
      }
    ]
  },
  {
    "dia": 25,
    "titulo": "Jesus: Mateus e Marcos",
    "capitulos": 44,
    "leituras": [
      {
        "id": "dia-25-leitura-1",
        "referencia": "Mateus 1–28"
      },
      {
        "id": "dia-25-leitura-2",
        "referencia": "Marcos 1–16"
      }
    ]
  },
  {
    "dia": 26,
    "titulo": "Jesus: Lucas e João",
    "capitulos": 45,
    "leituras": [
      {
        "id": "dia-26-leitura-1",
        "referencia": "Lucas 1–24"
      },
      {
        "id": "dia-26-leitura-2",
        "referencia": "João 1–21"
      }
    ]
  },
  {
    "dia": 27,
    "titulo": "A igreja nascente e as primeiras cartas",
    "capitulos": 37,
    "leituras": [
      {
        "id": "dia-27-leitura-1",
        "referencia": "Atos 1–12"
      },
      {
        "id": "dia-27-leitura-2",
        "referencia": "Tiago 1–5"
      },
      {
        "id": "dia-27-leitura-3",
        "referencia": "Atos 13–15"
      },
      {
        "id": "dia-27-leitura-4",
        "referencia": "Gálatas 1–6"
      },
      {
        "id": "dia-27-leitura-5",
        "referencia": "Atos 16–18"
      },
      {
        "id": "dia-27-leitura-6",
        "referencia": "1 Tessalonicenses 1–5"
      },
      {
        "id": "dia-27-leitura-7",
        "referencia": "2 Tessalonicenses 1–3"
      }
    ]
  },
  {
    "dia": 28,
    "titulo": "Éfeso e Corinto",
    "capitulos": 31,
    "leituras": [
      {
        "id": "dia-28-leitura-1",
        "referencia": "Atos 19, 20"
      },
      {
        "id": "dia-28-leitura-2",
        "referencia": "1 Coríntios 1–16"
      },
      {
        "id": "dia-28-leitura-3",
        "referencia": "2 Coríntios 1–13"
      }
    ]
  },
  {
    "dia": 29,
    "titulo": "Romanos, Roma e as cartas da prisão",
    "capitulos": 39,
    "leituras": [
      {
        "id": "dia-29-leitura-1",
        "referencia": "Romanos 1–16"
      },
      {
        "id": "dia-29-leitura-2",
        "referencia": "Atos 21–28"
      },
      {
        "id": "dia-29-leitura-3",
        "referencia": "Efésios 1–6"
      },
      {
        "id": "dia-29-leitura-4",
        "referencia": "Filipenses 1–4"
      },
      {
        "id": "dia-29-leitura-5",
        "referencia": "Colossenses 1–4"
      },
      {
        "id": "dia-29-leitura-6",
        "referencia": "Filemom 1"
      }
    ]
  },
  {
    "dia": 30,
    "titulo": "Cartas pastorais e cartas gerais",
    "capitulos": 35,
    "leituras": [
      {
        "id": "dia-30-leitura-1",
        "referencia": "1 Timóteo 1–6"
      },
      {
        "id": "dia-30-leitura-2",
        "referencia": "Tito 1–3"
      },
      {
        "id": "dia-30-leitura-3",
        "referencia": "2 Timóteo 1–4"
      },
      {
        "id": "dia-30-leitura-4",
        "referencia": "Hebreus 1–13"
      },
      {
        "id": "dia-30-leitura-5",
        "referencia": "1 Pedro 1–5"
      },
      {
        "id": "dia-30-leitura-6",
        "referencia": "2 Pedro 1–3"
      },
      {
        "id": "dia-30-leitura-7",
        "referencia": "Judas 1"
      }
    ]
  },
  {
    "dia": 31,
    "titulo": "As cartas de João e o Apocalipse",
    "capitulos": 29,
    "leituras": [
      {
        "id": "dia-31-leitura-1",
        "referencia": "1 João 1–5"
      },
      {
        "id": "dia-31-leitura-2",
        "referencia": "2 João 1"
      },
      {
        "id": "dia-31-leitura-3",
        "referencia": "3 João 1"
      },
      {
        "id": "dia-31-leitura-4",
        "referencia": "Apocalipse 1–22"
      }
    ]
  }
];

export default planoLeitura;
