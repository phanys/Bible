"use client";

import Link from "next/link";
import ProgressBar from "./ProgressBar";
import { resumoDoDia, useReadingProgress } from "../hooks/useReadingProgress";

const ROTULOS = { concluido: "Concluído", andamento: "Em andamento", "nao-iniciado": "Não iniciado" };

export default function DayCard({ dia }) {
  const { marcadas } = useReadingProgress();
  const { total, feitas, estado } = resumoDoDia(dia, marcadas);
  return (
    <Link href={`/dia/${dia.dia}`} className={`dia dia-${estado}`}>
      <span className="dia-numero">Dia {dia.dia}</span>
      <span className="dia-titulo">{dia.titulo}</span>
      <ProgressBar valor={feitas} total={total} rotulo={`Progresso do dia ${dia.dia}`} />
      <span className="dia-estado">
        <span>{ROTULOS[estado]}</span>
        <span>{feitas} de {total}</span>
      </span>
    </Link>
  );
}
