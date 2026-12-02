// Confere se o cronograma cobre os 66 livros e os 1.189 capítulos, sem omissões nem repetições.
import { readFile } from "node:fs/promises";

const CANON = {
  "Gênesis": 50,
  "Êxodo": 40,
  "Levítico": 27,
  "Números": 36,
  "Deuteronômio": 34,
  "Josué": 24,
  "Juízes": 21,
  "Rute": 4,
  "1 Samuel": 31,
  "2 Samuel": 24,
  "1 Reis": 22,
  "2 Reis": 25,
  "1 Crônicas": 29,
  "2 Crônicas": 36,
  "Esdras": 10,
  "Neemias": 13,
  "Ester": 10,
  "Jó": 42,
  "Salmos": 150,
  "Provérbios": 31,
  "Eclesiastes": 12,
  "Cântico dos Cânticos": 8,
  "Isaías": 66,
  "Jeremias": 52,
  "Lamentações": 5,
  "Ezequiel": 48,
  "Daniel": 12,
  "Oseias": 14,
  "Joel": 3,
  "Amós": 9,
  "Obadias": 1,
  "Jonas": 4,
  "Miqueias": 7,
  "Naum": 3,
  "Habacuque": 3,
  "Sofonias": 3,
  "Ageu": 2,
  "Zacarias": 14,
  "Malaquias": 4,
  "Mateus": 28,
  "Marcos": 16,
  "Lucas": 24,
  "João": 21,
  "Atos": 28,
  "Romanos": 16,
  "1 Coríntios": 16,
  "2 Coríntios": 13,
  "Gálatas": 6,
  "Efésios": 6,
  "Filipenses": 4,
  "Colossenses": 4,
  "1 Tessalonicenses": 5,
  "2 Tessalonicenses": 3,
  "1 Timóteo": 6,
  "2 Timóteo": 4,
  "Tito": 3,
  "Filemom": 1,
  "Hebreus": 13,
  "Tiago": 5,
  "1 Pedro": 5,
  "2 Pedro": 3,
  "1 João": 5,
  "2 João": 1,
  "3 João": 1,
  "Judas": 1,
  "Apocalipse": 22
};

const origem = await readFile(new URL("../data/planoLeitura.js", import.meta.url), "utf8");
const plano = (await import("data:text/javascript;charset=utf-8," + encodeURIComponent(origem))).default;

const erros = [];
const vistos = Object.fromEntries(Object.keys(CANON).map((l) => [l, new Map()]));
const ids = new Set();
if (plano.length !== 31) erros.push(`O plano tem ${plano.length} dias (esperado: 31).`);

for (const dia of plano) {
  let capitulosDoDia = 0;
  if (dia.leituras.length === 0) erros.push(`Dia ${dia.dia} sem leituras.`);
  for (const leitura of dia.leituras) {
    if (ids.has(leitura.id)) erros.push(`Id repetido: ${leitura.id}`);
    ids.add(leitura.id);
    const m = leitura.referencia.match(/^(.+?) (\d[\d–, ]*)$/);
    if (!m || !(m[1] in CANON)) { erros.push(`Referência inválida: "${leitura.referencia}"`); continue; }
    for (const trecho of m[2].split(",")) {
      const [a, b = a] = trecho.trim().split("–").map(Number);
      for (let c = a; c <= b; c++) {
        if (c < 1 || c > CANON[m[1]]) { erros.push(`Capítulo inexistente: ${m[1]} ${c}`); continue; }
        vistos[m[1]].set(c, (vistos[m[1]].get(c) || 0) + 1);
        capitulosDoDia++;
      }
    }
  }
  if (dia.capitulos !== capitulosDoDia) erros.push(`Dia ${dia.dia}: campo "capitulos" (${dia.capitulos}) difere da contagem (${capitulosDoDia}).`);
}

let total = 0;
for (const [livro, n] of Object.entries(CANON)) {
  for (let c = 1; c <= n; c++) {
    const vezes = vistos[livro].get(c) || 0;
    if (vezes === 0) erros.push(`Omitido: ${livro} ${c}`);
    if (vezes > 1) erros.push(`Repetido (${vezes}x): ${livro} ${c}`);
    if (vezes === 1) total++;
  }
}

console.log(`Dias: ${plano.length} | Livros: ${Object.keys(CANON).length} | Capítulos cobertos: ${total} de 1189`);
console.log("Capítulos por dia:", plano.map((d) => d.capitulos).join(" "));
if (erros.length) { console.error("\nProblemas encontrados:\n- " + erros.join("\n- ")); process.exit(1); }
console.log("Cronograma conferido: nenhum capítulo omitido ou repetido.");
