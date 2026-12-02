"use client";

import ProgressBar from "./ProgressBar";
import { resumoDoDia, useReadingProgress } from "../hooks/useReadingProgress";

export default function ReadingChecklist({ dia }) {
  const { marcadas, alternar } = useReadingProgress();
  const { total, feitas, estado } = resumoDoDia(dia, marcadas);
  return (
    <>
      <div className="progresso-dia">
        <p>
          <strong>{feitas} de {total}</strong> leituras marcadas{estado === "concluido" ? ". Dia concluído." : ""}
        </p>
        <ProgressBar valor={feitas} total={total} rotulo={`Progresso do dia ${dia.dia}`} />
      </div>
      <ul className="leituras">
        {dia.leituras.map((leitura) => {
          const marcado = marcadas.has(leitura.id);
          return (
            <li key={leitura.id}>
              <label className={marcado ? "leitura feita" : "leitura"}>
                <input type="checkbox" checked={marcado} onChange={() => alternar(leitura.id)} />
                <span className="caixa" aria-hidden="true" />
                <span className="referencia">{leitura.referencia}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </>
  );
}
