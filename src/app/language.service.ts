import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable, signal } from '@angular/core';

type Language = 'es' | 'en';
const preference = 'portfolio-language';

function savedLanguage(): Language {
  try {
    return localStorage.getItem(preference) === 'en' ? 'en' : 'es';
  } catch {
    return 'es';
  }
}

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly current = signal<Language>(savedLanguage());
  readonly english = computed(() => this.current() === 'en');

  constructor() {
    const document = inject(DOCUMENT);
    const title = document.title;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const description = meta?.content ?? '';
    effect(() => {
      document.documentElement.lang = this.current();
      document.title = this.english() ? 'Agustín Benítez — Web Developer & Indie Game Dev' : title;
      if (meta) meta.content = this.english()
        ? 'Explore web apps, extensions and indie games by Agustín Benítez, web developer and creator of Arch: Origins of a King. View my education and CV.'
        : description;
    });
  }

  select(language: Language): void {
    this.current.set(language);
    try {
      localStorage.setItem(preference, language);
    } catch {
      // Si el navegador bloquea el almacenamiento, el cambio sigue activo en esta página.
    }
  }
}
