import { useEffect, useState } from "react";

// useState que sobrevive ao recarregar a página (se o navegador permitir)
export default function useStoredState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(key));
      return Array.isArray(saved) ? saved : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* armazenamento indisponível: ignora */
    }
  }, [key, value]);

  return [value, setValue];
}
