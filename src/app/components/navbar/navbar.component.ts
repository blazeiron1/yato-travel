import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService, Lang } from '../../services/translation.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  isScrolled = false;
  isHidden = false;
  menuOpen = false;
  langOpen = false;
  private lastScrollY = 0;

  constructor(public ts: TranslationService) {}

  get t() { return this.ts.t(); }
  get currentLang() { return this.ts.currentLang(); }

  setLang(lang: Lang): void {
    this.ts.setLang(lang);
    this.langOpen = false;
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const current = window.scrollY;
    this.isScrolled = current > 60;
    if (current > this.lastScrollY && current > 100) {
      this.isHidden = true;
    } else {
      this.isHidden = false;
    }
    this.lastScrollY = current;
  }

  @HostListener('document:click', ['$event'])
  onDocClick(e: MouseEvent): void {
    const target = e.target as HTMLElement;
    if (!target.closest('.lang-switcher')) {
      this.langOpen = false;
    }
  }

  scrollTo(id: string): void {
    this.menuOpen = false;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  toggleLang(): void {
    this.langOpen = !this.langOpen;
  }
}
