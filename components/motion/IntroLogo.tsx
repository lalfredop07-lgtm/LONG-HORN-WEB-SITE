import { Logo } from "@/components/ui/Logo";
import { CUERNOS_PATH, CUERNOS_VIEWBOX } from "@/lib/cuernos-path";

/**
 * Intro de carga de la portada: los cuernos se dibujan con un trazo de
 * brasa, se rellenan, ceden el sitio al logotipo oficial y el telón sube
 * descubriendo el hero.
 *
 * Diseño defensivo, porque una capa a pantalla completa no puede quedarse
 * atascada nunca:
 *  · Es un componente de servidor. Toda la coreografía es CSS (ver «Intro
 *    de carga» en globals.css) y termina con el telón fuera de pantalla por
 *    sí sola, aunque React no llegue a hidratar.
 *  · El script en línea decide ANTES del primer pintado si se muestra:
 *    solo una vez por sesión, nunca con movimiento reducido y nunca sin
 *    JavaScript (sin la clase `lh-intro` la capa es `display: none`).
 *  · Un clic, un toque o cualquier tecla la saltan. Un temporizador de
 *    seguridad la retira pase lo que pase.
 *  · Mientras dura, las entradas del hero (`data-entrada`) quedan en pausa
 *    y arrancan justo cuando sube el telón, para que el logotipo grande
 *    aparezca a la vista y no detrás de la capa.
 *  · Al navegar a «/» desde otra página no hay recarga: el script no se
 *    ejecuta y la intro no vuelve a salir. Es lo deseado.
 */
const SCRIPT = `(function(){try{
var d=document.documentElement;
if(sessionStorage.getItem('lh-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
sessionStorage.setItem('lh-intro','1');
d.classList.add('lh-intro','lh-intro-pausa');
var esSalida=function(e){return e.animationName.indexOf('lh-intro-sale')===0};
var saltar=function(){d.classList.add('lh-intro-saltar')};
var fin=function(){d.classList.remove('lh-intro','lh-intro-pausa','lh-intro-saltar');document.removeEventListener('keydown',saltar);document.removeEventListener('pointerdown',saltar)};
document.addEventListener('animationstart',function(e){if(esSalida(e))d.classList.remove('lh-intro-pausa')});
document.addEventListener('animationend',function(e){if(esSalida(e))fin()});
document.addEventListener('keydown',saltar);
document.addEventListener('pointerdown',saltar);
setTimeout(fin,4500);
}catch(e){}})();`;

export function IntroLogo() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
      <div id="lh-intro" className="lh-intro-capa" aria-hidden="true">
        <div className="lh-intro-centro">
          <div className="lh-intro-marca">
            <svg viewBox={CUERNOS_VIEWBOX} className="lh-intro-cuernos" fill="none">
              <path d={CUERNOS_PATH} pathLength={1} />
            </svg>
            <div className="lh-intro-logo">
              {/* Mismo `alto` que el logotipo del hero: misma URL, una sola descarga. */}
              <Logo alto={300} prioridad className="h-auto w-full" />
            </div>
          </div>
          <span className="lh-intro-barra" />
        </div>
      </div>
    </>
  );
}
