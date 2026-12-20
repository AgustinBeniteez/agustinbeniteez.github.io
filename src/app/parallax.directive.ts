import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';

@Directive({ selector: '[appParallax]' })
export class ParallaxDirective {
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const layers = Array.from(this.host.querySelectorAll<HTMLElement>('[data-depth]'), element => ({
        element,
        content: element.firstElementChild as HTMLElement,
        depth: Number(element.dataset['depth'])
      }));
      for (const { element, depth } of layers) {
        element.style.setProperty('--shift', depth * 100 + 'svh');
      }

      const motion = matchMedia('(prefers-reduced-motion: no-preference)');
      const mouse = matchMedia('(hover: hover) and (pointer: fine)');
      const nativeScroll = CSS.supports('animation-timeline: view()');
      const events = new AbortController();
      const options = { passive: true, signal: events.signal };
      let frame = 0;
      let x = 0;
      let y = 0;

      // El scroll mueve la capa y el puntero solo su contenido. No hay un bucle en reposo.
      const paint = () => {
        frame = 0;
        const distance = nativeScroll ? 0 : Math.max(0, -this.host.getBoundingClientRect().top);
        for (const { element, content, depth } of layers) {
          content.style.transform = motion.matches && (x || y)
            ? 'translate(' + x * depth + 'px, ' + y * depth + 'px)' : '';
          if (!nativeScroll) {
            element.style.transform = motion.matches ? 'translateY(' + distance * depth + 'px)' : '';
          }
        }
      };
      const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
      const reset = () => { x = y = 0; schedule(); };
      const move = (event: PointerEvent) => {
        const { innerWidth, innerHeight } = window;
        x = (0.5 - event.clientX / innerWidth) * Math.min(innerWidth * .1, 96);
        y = (0.5 - event.clientY / innerHeight) * Math.min(innerHeight * .1, 68);
        schedule();
      };

      let visible = false;
      const sync = () => {
        const active = visible && motion.matches;
        this.host.removeEventListener('pointermove', move);
        window.removeEventListener('scroll', schedule);
        if (active && mouse.matches) this.host.addEventListener('pointermove', move, options);
        if (active && !nativeScroll) window.addEventListener('scroll', schedule, options);
        reset();
      };
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      observer.observe(this.host);
      this.host.addEventListener('pointerleave', reset, options);
      motion.addEventListener('change', sync, options);
      mouse.addEventListener('change', sync, options);
      this.destroyRef.onDestroy(() => {
        observer.disconnect();
        events.abort();
        cancelAnimationFrame(frame);
      });
    });
  }
}
