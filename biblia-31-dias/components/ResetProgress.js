"use client";

import { useState } from "react";
import { useReadingProgress } from "../hooks/useReadingProgress";

export default function ResetProgress() {
  const { reiniciar } = useReadingProgress();
  const [confirmando, setConfirmando] = useState(false);

  if (!confirmando) {
    return (
      <button type="button" className="botao-discreto" onClick={() => setConfirmando(true)}>
        Reiniciar progresso
      </button>
    );
  }
  return (
    <div className="confirmar" role="alert">
      <p>Apagar todas as marcações de leitura? Isso não pode ser desfeito.</p>
      <div className="acoes">
        <button type="button" className="botao" onClick={() => { reiniciar(); setConfirmando(false); }}>
          Sim, reiniciar
        </button>
        <button type="button" className="botao-discreto" onClick={() => setConfirmando(false)}>
          Cancelar
        </button>
      </div>
    </div>
  );
}
