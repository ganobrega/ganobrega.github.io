import { createTimeline } from 'animejs/timeline';
import { onScroll } from 'animejs/events';

const TEXT = {
  'pt-br': { of: 'de', play: 'ver animação', replay: 'ver de novo' },
  en: { of: 'of', play: 'watch the animation', replay: 'watch again' },
  es: { of: 'de', play: 'ver animación', replay: 'ver de nuevo' },
};
const make = (className: string, parent: Element) => {
  const el = document.createElement('span');
  el.className = className;
  parent.append(el);
  return el;
};

/**
 * Reproduz um benchmark a partir das medições reais em `data-samples` (em ordem).
 * `data-unit` é a unidade delas; `data-pace`, quantos ms de animação dura cada unidade,
 * igual em todas as faixas; `data-max`, o fim da escala. Cada medição avança pela faixa pelo
 * tempo que durou e deixa um ponto onde terminou.
 * Sem JavaScript, o HTML do artigo já mostra a mediana.
 */
export function initBench(root: HTMLElement) {
  const max = Number(root.dataset.max);
  const pace = Number(root.dataset.pace);
  const locale = document.documentElement.lang;
  const text = TEXT[locale as keyof typeof TEXT] ?? TEXT.en;
  const format = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const lanes = [...root.querySelectorAll<HTMLElement>('.bench-lane')].map((lane) => {
    const samples = lane.dataset.samples!.split(' ').map(Number);
    const track = lane.querySelector('.bench-track')!;
    const run = make('bench-run', track);
    const dots = samples.map((sample, i) => {
      const dot = make('bench-dot', track);
      dot.style.left = `${(sample / max) * 100}%`;
      dot.style.top = `${22 + ((i * 37) % 57)}%`; // espalha na vertical para os pontos não se cobrirem
      return dot;
    });
    const value = lane.querySelector<HTMLElement>('.bench-value')!;
    return { samples, run, dots, value, median: lane.querySelector<HTMLElement>('.bench-median')!, summary: value.innerHTML };
  });

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'bench-replay';
  root.append(button);

  // Quem prefere menos movimento vê direto o resultado, com todos os pontos, e só anima se pedir.
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timeline: ReturnType<typeof build> | undefined;
  const play = () => {
    lanes.forEach(({ value }) => { value.textContent = '…'; });
    button.textContent = `↻ ${text.replay}`;
    if (timeline) timeline.restart();
    else timeline = build(lanes, { max, pace, text, format, unit: root.dataset.unit!, autoplay: reduced || onScroll({ target: root, enter: 'bottom center' }) });
  };
  if (reduced) button.textContent = `▶ ${text.play}`;
  else play();
  button.addEventListener('click', play);
}

interface Lane { samples: number[]; run: HTMLElement; dots: HTMLElement[]; value: HTMLElement; median: HTMLElement; summary: string }
interface Options { max: number; pace: number; text: { of: string }; format: Intl.NumberFormat; unit: string; autoplay: true | ReturnType<typeof onScroll> }

function build(lanes: Lane[], { max, pace, text, format, unit, autoplay }: Options) {
  const timeline = createTimeline({ defaults: { ease: 'linear' }, autoplay });

  for (const { samples, run, dots, value, median, summary } of lanes) {
    let at = 0;
    timeline.set(median, { opacity: 0 }, 0).set(dots, { opacity: 0 }, 0);
    samples.forEach((sample, i) => {
      const duration = sample * pace;
      timeline.add(run, { scaleX: [0, sample / max], duration }, at);
      at += duration;
      timeline
        .add(dots[i], { opacity: [0, 0.7], scale: [2.2, 1], duration: 220 }, at)
        .call(() => { value.innerHTML = `${format.format(sample)} ${unit}<small>${i + 1} ${text.of} ${samples.length}</small>`; }, at);
    });
    timeline
      .add(run, { opacity: [1, 0], duration: 200 }, at)
      .add(median, { opacity: [0, 1], duration: 300 }, at + 150)
      .call(() => { value.innerHTML = summary; }, at + 150);
  }
  return timeline;
}
