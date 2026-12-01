import { useEffect, useState } from 'react';

// false no HTML pré-renderizado e na primeira renderização do navegador; true depois.
// Serve para mostrar o que depende do relógio ou do navegador sem divergir do HTML gerado no build.
export function useMontado() {
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);
  return montado;
}
