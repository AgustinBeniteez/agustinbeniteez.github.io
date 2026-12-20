import { PROJECTS_EN, EDUCATION_EN, EXPERIENCE_EN } from './data/portfolio.en';
import { LanguageService } from './language.service';
import { ParallaxDirective } from './parallax.directive';
import { DeskComponent } from './art/desk.component';
import { ChangeDetectionStrategy, Component, computed, inject, ElementRef, signal, viewChild } from '@angular/core';
import { DEVELOPER_PROFILE, EDUCATION_DATA, EXPERIENCE_DATA, PROJECTS_DATA } from './data/portfolio.data';
import { Project } from './models/project.model';
import { ProjectModalComponent } from './components/project-modal/project-modal.component';
import { CvModalComponent } from './components/cv-modal/cv-modal.component';

@Component({
  selector: 'app-root',
  imports: [ProjectModalComponent, CvModalComponent, ParallaxDirective, DeskComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css', './game-cover.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  readonly language = inject(LanguageService);
  readonly profile = DEVELOPER_PROFILE;
  readonly education = computed(() => this.language.english()
    ? [...EDUCATION_DATA].reverse().map(item => ({ ...item, ...EDUCATION_EN[item.id] }))
    : [...EDUCATION_DATA].reverse());
  readonly experience = computed(() => this.language.english()
    ? EXPERIENCE_DATA.map(item => ({ ...item, ...EXPERIENCE_EN[item.id] }))
    : EXPERIENCE_DATA);
  private readonly catalog = computed(() => this.language.english()
    ? PROJECTS_DATA.map(item => ({ ...item, ...PROJECTS_EN[item.id] }))
    : PROJECTS_DATA);
  readonly game = computed(() => this.catalog().find(project => project.category === 'game')!);
  readonly projects = computed(() => this.catalog().filter(project => project.category !== 'game'));
  readonly filters = [
    { id: 'all', label: 'Todos', en: 'All' },
    { id: 'web', label: 'Web y apps', en: 'Web & apps' },
    { id: 'tools', label: 'Herramientas', en: 'Tools' }
  ] as const;
  readonly filter = signal<'all' | 'web' | 'tools'>('all');
  readonly visibleProjects = computed(() => {
    const filter = this.filter();
    if (filter === 'all') return this.projects();
    return this.projects().filter(project => filter === 'web'
      ? project.category === 'web'
      : project.category === 'extension' || project.category === 'tool');
  });

  readonly gameMode = signal(['#arch', '#juego', '#arch-trailer-section'].includes(location.hash));
  readonly menuOpen = signal(false);
  readonly artwork = signal(0);
  readonly illustrations = [8, 7, 6, 13].map(id => 'assets/images/arch/creditsBackground' + id + '.webp');
  readonly playVideo = signal(false);
  readonly detail = signal<Project | 'cv' | null>(null);
  private readonly modal = viewChild.required<ElementRef<HTMLDialogElement>>('modal');

  goHome(event: MouseEvent): void {
    if (this.gameMode() && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      this.toggleMode();
      return;
    }
    this.menuOpen.set(false);
  }

  toggleMode(): void {
    this.menuOpen.set(false);
    this.playVideo.set(false);
    this.artwork.set(0);
    this.gameMode.update(active => !active);
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  openDetail(detail: Project | 'cv'): void {
    this.menuOpen.set(false);
    this.detail.set(detail);
    this.modal().nativeElement.showModal();
  }
}
