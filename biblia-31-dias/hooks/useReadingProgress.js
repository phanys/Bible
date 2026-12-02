"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import planoLeitura from "../data/planoLeitura";

const CHAVE = "biblia-31-dias:progresso:v1";
const IDS_VALIDOS = new Set(planoLeitura.flatMap((d) => d.leituras.map((l) => l.id)));

function ler() {
  try {
    const lista = JSON.parse(window.localStorage.getItem(CHAVE) || "[]");
    return Array.isArray(lista) ? lista.filter((id) => IDS_VALIDOS.has(id)) : [];
  } catch {
    return [];
  }
}

function gravar(marcadas) {
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify([...marcadas]));
  } catch {
    // Armazenamento indisponível (modo privado, cota cheia): o app segue funcionando sem salvar.
  }
}

// O estado do dia é sempre calculado a partir das marcações, nunca guardado à parte.
export function resumoDoDia(dia, marcadas) {
  const total = dia.leituras.length;
  const feitas = dia.leituras.filter((l) => marcadas.has(l.id)).length;
  const estado = feitas === total ? "concluido" : feitas > 0 ? "andamento" : "nao-iniciado";
  return { total, feitas, estado };
}

const Contexto = createContext(null);

export function ProgressProvider({ children }) {
  // Começa vazio no servidor e no primeiro render do cliente; o localStorage só é lido após a montagem.
  const [marcadas, setMarcadas] = useState(() => new Set());
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    setMarcadas(new Set(ler()));
    setCarregado(true);
    const aoMudar = (e) => {
      if (e.key === CHAVE || e.key === null) setMarcadas(new Set(ler()));
    };
    window.addEventListener("storage", aoMudar);
    return () => window.removeEventListener("storage", aoMudar);
  }, []);

  useEffect(() => {
    if (carregado) gravar(marcadas);
  }, [marcadas, carregado]);

  const alternar = useCallback((id) => {
    setMarcadas((anterior) => {
      const proximo = new Set(anterior);
      if (proximo.has(id)) proximo.delete(id);
      else proximo.add(id);
      return proximo;
    });
  }, []);

  const reiniciar = useCallback(() => setMarcadas(new Set()), []);

  const valor = useMemo(() => ({ marcadas, carregado, alternar, reiniciar }), [marcadas, carregado, alternar, reiniciar]);
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useReadingProgress() {
  return useContext(Contexto);
}
