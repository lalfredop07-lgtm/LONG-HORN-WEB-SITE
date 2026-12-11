import type { CSSProperties } from "react";

/**
 * Chispas de brasa que suben desde el borde inferior del contenedor.
 *
 * Puramente decorativo y solo CSS (ver `.lh-chispa` en globals.css): sin
 * estado ni JavaScript, así que puede vivir en componentes de servidor.
 * Los valores son fijos (no aleatorios) para que servidor y cliente pinten
 * exactamente lo mismo. Los retardos negativos hacen que, al cargar, las
 * chispas ya estén a medio camino en vez de arrancar todas a la vez.
 *
 * El contenedor padre debe ser `relative` y `overflow-hidden`.
 */
const CHISPAS = [
  { x: 6, t: 2, dur: 6.5, retraso: -1.2, deriva: 18, subida: 260 },
  { x: 13, t: 3, dur: 8, retraso: -4.6, deriva: -14, subida: 320 },
  { x: 21, t: 2, dur: 5.8, retraso: -2.9, deriva: 24, subida: 220 },
  { x: 29, t: 4, dur: 9, retraso: -6.1, deriva: -22, subida: 360 },
  { x: 36, t: 2, dur: 6.2, retraso: -0.4, deriva: 12, subida: 240 },
  { x: 44, t: 3, dur: 7.4, retraso: -5.3, deriva: -10, subida: 300 },
  { x: 52, t: 2, dur: 5.6, retraso: -3.4, deriva: 20, subida: 210 },
  { x: 59, t: 3, dur: 8.6, retraso: -7.2, deriva: -26, subida: 340 },
  { x: 66, t: 2, dur: 6.8, retraso: -1.9, deriva: 16, subida: 250 },
  { x: 73, t: 4, dur: 9.4, retraso: -3.8, deriva: -18, subida: 380 },
  { x: 80, t: 2, dur: 6, retraso: -5.9, deriva: 22, subida: 230 },
  { x: 87, t: 3, dur: 7.8, retraso: -2.4, deriva: -12, subida: 310 },
  { x: 94, t: 2, dur: 6.4, retraso: -4.1, deriva: 14, subida: 260 },
];

export function Chispas({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {CHISPAS.map((c, i) => (
        <span
          key={i}
          className="lh-chispa"
          style={
            {
              left: `${c.x}%`,
              width: `${c.t}px`,
              height: `${c.t}px`,
              "--dur": `${c.dur}s`,
              "--retraso": `${c.retraso}s`,
              "--deriva": `${c.deriva}px`,
              "--subida": `${c.subida}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
