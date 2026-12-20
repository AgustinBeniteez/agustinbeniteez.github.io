import { LanguageService } from '../../language.service';
import { computed, inject, Component, EventEmitter, Output, signal, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-cv-modal',
  standalone: true,
  templateUrl: './cv-modal.component.html',
  styleUrls: ['./cv-modal.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CvModalComponent {
  readonly language = inject(LanguageService);
  @Output() close = new EventEmitter<void>();

  readonly filename = computed(() => this.language.english() ? 'CV_Agustin_Benitez_Lopez_EN.pdf' : 'CV_Agustin_Benitez_Lopez.pdf');
  readonly isDownloading = signal<boolean>(false);

  async downloadPdf(): Promise<void> {
    if (this.isDownloading()) return;

    const element = document.getElementById('cv-printable-folio');
    if (!element) return;

    this.isDownloading.set(true);

    try {
      const [html2pdfModule] = await Promise.all([
        import('html2pdf.js'),
        ...Array.from(element.querySelectorAll('img'), img => img.decode())
      ]);
      const html2pdf = (html2pdfModule as any).default || html2pdfModule;

      const opt = {
        margin: 0,
        filename: this.filename(),
        image: { type: 'jpeg' as const, quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          logging: false,
          scrollY: 0,
          scrollX: 0,
          windowWidth: 1280,
          onclone: (clonedDoc: Document) => {
            // Apply upward baseline correction to all folios cloned by html2pdf
            const folios = clonedDoc.querySelectorAll('#cv-printable-folio');
            folios.forEach(folio => {
              const tags = folio.querySelectorAll<HTMLElement>(
                '.tech-pill, .exp-chip, .banner-chip-code, .lang-badge, .proj-card-tech, .exp-period'
              );
              tags.forEach(el => {
                const span = clonedDoc.createElement('span');
                span.style.cssText = 'position:relative;top:-6px;display:inline-block';
                span.textContent = el.textContent;
                el.replaceChildren(span);
              });

              const statusChip = folio.querySelector<HTMLElement>('.banner-chip-status');
              if (statusChip) {
                const label = clonedDoc.createElement('span');
                label.style.cssText = 'position: relative; top: -6px; display: inline-block';
                label.textContent = statusChip.textContent;
                const dot = statusChip.querySelector('.pulse-dot');
                statusChip.replaceChildren(...(dot ? [dot, label] : [label]));
              }
            });
          }
        },
        jsPDF: {
          unit: 'mm',
          format: 'a4',
          orientation: 'portrait' as const
        }
      };

      await html2pdf()
        .set(opt)
        .from(element)
        .toPdf()
        .get('pdf')
        .then((pdf: any) => {
          const totalPages = pdf.internal.getNumberOfPages();
          if (totalPages > 1) {
            for (let i = totalPages; i > 1; i--) {
              pdf.deletePage(i);
            }
          }
        })
        .save();
    } catch (error) {
      console.error('Error generating direct PDF:', error);
      window.print();
    } finally {
      this.isDownloading.set(false);
    }
  }

  closeModal(): void {
    this.close.emit();
  }
}
