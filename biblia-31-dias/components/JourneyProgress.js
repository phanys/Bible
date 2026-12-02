"use client";

import Link from "next/link";
import ProgressBar from "./ProgressBar";
import planoLeitura from "../data/planoLeitura";
import { resumoDoDia, useReadingProgress } from "../hooks/useReadingProgress";

export default function JourneyProgress() {
  const { marcadas, carregado } = useReadingProgress();
  const concluidos = planoLeitura.filter((d) => resumoDoDia(d, marcadas).estado === "concluido").length;
  const proximo = planoLeitura.find((d) => resumoDoDia(d, marcadas).estado !== "concluido");
  return (
    <section className="geral" aria-label="Progresso geral da jornada">
      <p className="geral-texto">
        <strong>{concluidos} de {planoLeitura.length}</strong> dias concluídos
      </p>
      <ProgressBar valor={concluidos} total={planoLeitura.length} rotulo="Progresso geral da jornada" />
      {carregado && proximo && (
        <Link className="botao" href={`/dia/${proximo.dia}`}>
          {marcadas.size > 0 ? `Continuar no dia ${proximo.dia}` : "Começar pelo dia 1"}
        </Link>
      )}
      {carregado && !proximo && <p>Você concluiu os 31 dias da jornada.</p>}
    </section>
  );
}
