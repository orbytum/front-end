import { createContext, useContext, useEffect } from "react";

interface CabecalhoContextData {
  definirTitulo: (titulo: string | null) => void;
}

export const CabecalhoContext = createContext<CabecalhoContextData>({
  definirTitulo: () => {},
});

export function useTituloPagina(titulo: string | null) {
  const { definirTitulo } = useContext(CabecalhoContext);
  useEffect(() => {
    definirTitulo(titulo);
    return () => definirTitulo(null);
  }, [titulo, definirTitulo]);
}
