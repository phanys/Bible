# A Bíblia em 31 dias

Checklist para ler a Bíblia protestante (66 livros, 1.189 capítulos) em ordem cronológica, em 31 dias.
Next.js (App Router), CSS e JavaScript. O progresso fica no `localStorage`; não há login nem banco de dados.

## Como usar

```bash
npm install
npm run verificar   # confere os 66 livros e os 1.189 capítulos
npm run dev         # http://localhost:3000
```

Para publicar: envie a pasta para um repositório no GitHub e importe o repositório na Vercel (o build padrão do Next.js funciona sem configuração).

## Estrutura

- `data/planoLeitura.js`: cronograma (dia, título, capítulos, leituras com `id` estável). Alterar o plano não exige mexer nos componentes.
- `hooks/useReadingProgress.js`: estado das marcações, leitura e gravação no `localStorage`, estado de cada dia calculado a partir das marcações.
- `components/`: `DayCard`, `ReadingChecklist`, `ProgressBar`, `JourneyProgress`, `ResetProgress`.
- `app/`: tela inicial e rota `/dia/[numero]` (de 1 a 31).
- `scripts/verificar-plano.mjs`: falha se algum capítulo estiver omitido ou repetido. Rode sempre que editar o plano.

## Sobre a cronologia

A ordem é uma organização de leitura, não uma datação exata. Escolhas que têm interpretações diferentes:

- **Jó** fica entre Gênesis 11 e 12, como posição tradicional no período patriarcal.
- **Salmos** com contexto indicado no título ou no relato ficam junto dos eventos (por exemplo, a fuga de Davi e o episódio com Bate-Seba). Os demais ficam em blocos próximos ao período tradicional de uso: Davi, Salomão, reino dividido, exílio e restauração. No dia 11 estão os salmos sem contexto datado.
- **Joel, Obadias e Naum** não têm datação segura; foram posicionados conforme a ordem mais comum nos planos cronológicos.
- **Cartas do Novo Testamento** seguem as viagens de Paulo em Atos; Tiago vem antes do concílio de Atos 15.

Carga diária: entre 29 e 45 capítulos (média de 38).
