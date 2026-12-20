import { LanguageService } from '../../language.service';
import { inject, ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project-modal',
  templateUrl: './project-modal.component.html',
  styleUrl: './project-modal.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectModalComponent {
  readonly language = inject(LanguageService);
  readonly project = input.required<Project>();
  readonly close = output<void>();
  readonly images = computed(() => {
    const { image, gallery } = this.project();
    return [...new Set([image, ...(gallery ?? [])])];
  });
  readonly imageIndex = signal(0);
  readonly expanded = signal(false);

  move(offset: number): void {
    const count = this.images().length;
    this.imageIndex.update(index => (index + offset + count) % count);
  }
}
