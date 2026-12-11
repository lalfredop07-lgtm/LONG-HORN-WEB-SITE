"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/**
 * Scroll con inercia en todo el sitio (Lenis).
 *
 * La rueda y el trackpad dejan de avanzar a saltos: la página se desliza y
 * frena con suavidad. Lenis mueve el scroll NATIVO de la ventana (no
 * transforma un contenedor), así que todo lo que depende de la posición
 * real sigue funcionando igual: `position: sticky`, IntersectionObserver
 * (Revelar, Contador), el parallax por CSS (`animation-timeline`) y el
 * relevo del logotipo del header.
 *
 * Decisiones:
 *  · En táctil se deja el scroll nativo del sistema (`syncTouch` apagado):
 *    el de iOS/Android ya es suave y el usuario lo tiene en los dedos.
 *  · Con movimiento reducido Lenis sigue 1:1 la entrada, sin suavizado
 *    (`respectReducedMotion`, activo por defecto).
 *  · `allowNestedScroll`: las zonas con scroll propio (lista de locales
 *    junto al mapa, menú móvil) se desplazan con normalidad.
 *  · `autoToggle`: se detiene solo cuando el documento tiene el scroll
 *    bloqueado (p. ej. durante la intro de la portada).
 *  · `anchors`: los enlaces a #anclas también se deslizan. No hace falta
 *    pasarle desplazamiento: Lenis ya descuenta por su cuenta el
 *    `scroll-padding-top` del documento (hueco de la cabecera fija) y el
 *    `scroll-margin-top` del destino. Sumarle un `offset` lo restaría dos
 *    veces y el ancla quedaría demasiado arriba.
 */
export function ScrollSuave() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      // Cuánto se acerca a la posición objetivo en cada fotograma: más bajo,
      // más largo y sedoso el frenado. 0.1 es el valor por defecto.
      lerp: 0.085,
      smoothWheel: true,
      allowNestedScroll: true,
      autoToggle: true,
      stopInertiaOnNavigate: true,
      anchors: true,
    });

    return () => lenis.destroy();
  }, []);

  return null;
}
