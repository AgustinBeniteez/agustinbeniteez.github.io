import { Component, computed, signal, OnDestroy, inject, ChangeDetectionStrategy } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DEVELOPER_PROFILE, EDUCATION_DATA, PROJECTS_DATA, SKILL_CATEGORIES } from './data/portfolio.data';
import { Project } from './models/project.model';
import { ProjectModalComponent } from './components/project-modal/project-modal.component';
import { CvModalComponent } from './components/cv-modal/cv-modal.component';
import { SoundService } from './services/sound.service';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProjectModalComponent, CvModalComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App implements OnDestroy {
  // Data
  readonly profile = DEVELOPER_PROFILE;
  readonly allProjects = PROJECTS_DATA;
  readonly skillCategories = SKILL_CATEGORIES;
  readonly educationList = EDUCATION_DATA;

  // State Signals
  readonly portfolioMode = signal<'web' | 'game'>('web');
  readonly selectedProject = signal<Project | null>(null);
  readonly isCvModalOpen = signal<boolean>(false);
  readonly activeTab = signal<'all' | 'game' | 'web' | 'tools' | 'about'>('all');

  // Active Tool in Figma Toolbar
  readonly activeTool = signal<'cursor' | 'frame' | 'pen' | 'text' | 'hand' | 'code'>('cursor');

  // Official Arch showcase artworks (rotating in Game Mode)
  readonly archArtworks = [
    'assets/images/arch/creditsBackground8.png',
    'assets/images/arch/creditsBackground7.png',
    'assets/images/arch/creditsBackground6.png',
    'assets/images/arch/creditsBackground13.png'
  ];
  readonly activeArchArtIndex = signal(0);
  readonly activeArchArtwork = computed(() => this.archArtworks[this.activeArchArtIndex()]);

  public sound = inject(SoundService);

  private archRotateTimer?: ReturnType<typeof setInterval>;

  ngOnDestroy(): void {
    if (this.archRotateTimer) clearInterval(this.archRotateTimer);
  }

  // Web Projects (Only web projects, tools and extensions - game is exclusive to Modo Juegos)
  readonly webProjects = computed(() => {
    const tab = this.activeTab();
    const allWeb = this.allProjects.filter(p => p.id !== 'arch-origins-of-a-king');
    if (tab === 'all') return allWeb;
    if (tab === 'web') return allWeb.filter(p => p.category === 'web');
    if (tab === 'tools') return allWeb.filter(p => p.category === 'extension' || p.category === 'tool');
    return allWeb;
  });

  // Featured Game Project ("Arch Origins Of A King") - Used exclusively in Game Mode
  readonly featuredGame = computed(() => {
    return this.allProjects.find(p => p.id === 'arch-origins-of-a-king') || this.allProjects[0];
  });

  // Backward-compatible alias for template
  readonly otherProjects = computed(() => {
    return this.webProjects();
  });

  // Navigation & Project Modal
  openProject(project: Project): void {
    this.sound.playPaperFlip();
    this.selectedProject.set(project);
  }

  closeProject(): void {
    this.sound.playPaperFlip();
    this.selectedProject.set(null);
  }

  // Curriculum Vitae Modal
  openCvModal(): void {
    this.sound.playPaperFlip();
    this.isCvModalOpen.set(true);
  }

  closeCvModal(): void {
    this.sound.playPaperFlip();
    this.isCvModalOpen.set(false);
  }

  setPortfolioMode(mode: 'web' | 'game'): void {
    this.sound.playPaperFlip();
    this.portfolioMode.set(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (this.archRotateTimer) {
      clearInterval(this.archRotateTimer);
      this.archRotateTimer = undefined;
    }

    if (mode === 'game') {
      this.activeArchArtIndex.set(0);
      setTimeout(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            this.archRotateTimer = setInterval(() => {
              gsap.to('.arch-hero-art-img', {
                opacity: 0,
                x: -20,
                duration: 0.35,
                ease: 'power2.in',
                onComplete: () => {
                  this.activeArchArtIndex.update(i => (i + 1) % this.archArtworks.length);
                  gsap.fromTo(
                    '.arch-hero-art-img',
                    { opacity: 0, x: 20 },
                    { opacity: 1, x: 0, duration: 0.45, ease: 'power3.out' }
                  );
                }
              });
            }, 3800);
          }
        });

        tl.set('.arch-intro-sword-bg', { opacity: 0, scale: 1.08 })
          .set('.arch-intro-center-logo', { opacity: 0, scale: 0.88 })
          .set('.arch-hero-art-col', { opacity: 0, x: -48, scale: 1.04 })
          .set('.arch-hero-info-col', { opacity: 0, x: 32 })
          .to('.arch-intro-sword-bg', { opacity: 0.92, scale: 1, duration: 0.6, ease: 'power2.out' })
          .to('.arch-intro-center-logo', { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, '-=0.35')
          .to('.arch-intro-center-logo', { opacity: 0, scale: 0.9, duration: 0.38, delay: 0.45, ease: 'power2.in' })
          .to('.arch-intro-sword-bg', { opacity: 0, scale: 1.05, duration: 0.65, ease: 'power2.inOut' }, '-=0.25')
          .to('.arch-hero-art-col', { opacity: 1, x: 0, scale: 1, duration: 0.8, ease: 'power3.out' }, '-=0.45')
          .to('.arch-hero-info-col', { opacity: 1, x: 0, duration: 0.75, ease: 'power3.out' }, '-=0.6');
      }, 30);
    }
  }

  setTab(tab: 'all' | 'game' | 'web' | 'tools' | 'about'): void {
    this.sound.playChime();
    this.activeTab.set(tab);
  }

  setTool(tool: 'cursor' | 'frame' | 'pen' | 'text' | 'hand' | 'code'): void {
    this.sound.playChime();
    this.activeTool.set(tool);
  }

  scrollToSection(id: string): void {
    this.sound.playChime();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  scrollToTrailer(): void {
    this.sound.playChime();
    const el = document.getElementById('arch-trailer-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
}
