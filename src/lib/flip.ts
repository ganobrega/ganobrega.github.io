import { createAnimatable } from 'animejs/animatable';
import { animate } from 'animejs/animation';
import { spring } from 'animejs/easings/spring';
import { set } from 'animejs/utils';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let running: ReturnType<typeof animate> | undefined;

/**
 * Gira o cartão até `angle`, afastando-o no meio do caminho. Um clique durante o giro continua de onde ele está.
 * Roda mesmo com "menos movimento", porque quem clicou pediu o giro; nesse caso, sem o balanço da mola.
 */
export function flipTo(card: HTMLElement, angle: number) {
  running = animate(card, {
    rotateY: reduced.matches ? { to: angle, duration: 700, ease: 'inOut(2)' } : { to: angle, ease: spring({ bounce: 0.3, duration: 900 }) },
    scale: [{ to: 0.84, duration: 300, ease: 'out(2)' }, { to: 1, duration: 500, ease: 'inOut(2)' }],
  });
}

/** Põe o cartão no ângulo sem animar e cancela o giro em andamento. */
export function setFlip(card: HTMLElement, angle: number) {
  running?.cancel();
  set(card, { rotateY: angle, scale: 1 });
}

/** Inclina o cartão na direção do mouse. No toque e com "menos movimento", fica parado. */
export function initTilt(scene: HTMLElement, card: HTMLElement, max = 9) {
  const tilt = createAnimatable(card, { rotateX: 350, rotateY: 350, ease: 'out(3)' });
  scene.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || reduced.matches) return;
    const box = scene.getBoundingClientRect();
    tilt.rotateY(((event.clientX - box.left) / box.width - 0.5) * 2 * max);
    tilt.rotateX((0.5 - (event.clientY - box.top) / box.height) * 2 * max);
  });
  scene.addEventListener('pointerleave', () => { tilt.rotateX(0); tilt.rotateY(0); });
}
