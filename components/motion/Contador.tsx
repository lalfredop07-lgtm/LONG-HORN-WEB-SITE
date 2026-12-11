"use client";

import { useEffect, useRef } from "react";

const DURACION_MS = 1600;

/** Curva de salida fuerte (equivale a --ease-lh-entrada): rápido y luego frena. */
function frenar(t: number) {
  return 1 - Math.pow(1 - t, 4);
}

/**
 * Número que cuenta desde 0 hasta `valor` la primera vez que se ve.
 *
 * El HTML del servidor ya trae el valor final: sin JavaScript, con
 * movimiento reducido o para un rastreador, el dato correcto se ve siempre.
 * Escribe directamente en el nodo (sin `setState`) para no re-renderizar en
 * cada fotograma.
 */
export function Contador({ valor, className = "" }: { valor: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const nodo = ref.current;
    if (!nodo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Si ya está en pantalla al cargar, se deja el valor final: contar
    // delante del usuario un dato que ya leyó sería un salto raro.
    if (nodo.getBoundingClientRect().top < window.innerHeight) return;

    nodo.textContent = "0";
    let frame = 0;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada?.isIntersecting) return;
        observador.disconnect();
        const inicio = performance.now();
        const paso = (ahora: number) => {
          const t = Math.min(1, (ahora - inicio) / DURACION_MS);
          nodo.textContent = String(Math.round(frenar(t) * valor));
          if (t < 1) frame = requestAnimationFrame(paso);
        };
        frame = requestAnimationFrame(paso);
      },
      { threshold: 0.6 },
    );
    observador.observe(nodo);

    return () => {
      observador.disconnect();
      cancelAnimationFrame(frame);
      nodo.textContent = String(valor);
    };
  }, [valor]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {valor}
    </span>
  );
}
