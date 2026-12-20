import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-desk',
  templateUrl: './desk.svg',
  styles: `
    svg { display: block; width: 100%; height: 100%; overflow: visible; }
    @media (max-aspect-ratio: 1/1) {
      .books { transform: translate(-43px, 110px) scale(.49, .65); }
      .tablet { transform: translate(40px, 30px) scale(.79, .9); }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DeskComponent {}
