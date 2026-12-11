import type { ReactNode } from "react";

/**
 * Palabra o fragmento en rojo de marca dentro de un titular.
 * Mantiene el acento cromático acotado al 3 % de la superficie.
 *
 * Dentro de un <Revelar>, `lh-rojo` hace que la palabra se «pinte» de
 * izquierda a derecha justo después de que entra el titular.
 */
export function Rojo({ children }: { children: ReactNode }) {
  return <span className="lh-rojo text-lh-red">{children}</span>;
}
