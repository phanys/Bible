import Link from "next/link";
import { notFound } from "next/navigation";
import planoLeitura from "../../../data/planoLeitura";
import ReadingChecklist from "../../../components/ReadingChecklist";

export const dynamicParams = false;

export function generateStaticParams() {
  return planoLeitura.map((d) => ({ numero: String(d.dia) }));
}

const buscar = (numero) => planoLeitura.find((d) => String(d.dia) === numero);

export async function generateMetadata({ params }) {
  const { numero } = await params;
  const dia = buscar(numero);
  return { title: dia ? `Dia ${dia.dia}: ${dia.titulo} | A Bíblia em 31 dias` : "Dia não encontrado" };
}

export default async function PaginaDia({ params }) {
  const { numero } = await params;
  const dia = buscar(numero);
  if (!dia) notFound();
  const anterior = planoLeitura.find((d) => d.dia === dia.dia - 1);
  const proximo = planoLeitura.find((d) => d.dia === dia.dia + 1);

  return (
    <main className="miolo pagina-dia">
      <Link href="/" className="voltar">Ver os 31 dias</Link>
      <header className="cabecalho-dia">
        <p>Dia {dia.dia} de {planoLeitura.length} da jornada</p>
        <h1>{dia.titulo}</h1>
        <p className="meta">{dia.capitulos} capítulos hoje</p>
      </header>
      <ReadingChecklist dia={dia} />
      <nav className="navegacao-dias" aria-label="Navegar entre os dias">
        {anterior ? <Link href={`/dia/${anterior.dia}`}>Dia {anterior.dia}</Link> : <span />}
        {proximo ? <Link href={`/dia/${proximo.dia}`}>Dia {proximo.dia}</Link> : <span />}
      </nav>
    </main>
  );
}
