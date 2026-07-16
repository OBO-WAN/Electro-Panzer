import { Component, HostListener, signal } from '@angular/core';

@Component({ selector: 'app-header', templateUrl: './header.html', styleUrl: './header.scss' })
export class HeaderComponent {
  protected readonly menuOpen = signal(false);
  protected readonly links = [{ fragment: 'servicios', label: 'Servicios' }, { fragment: 'por-que', label: 'Por qué elegirnos' }, { fragment: 'mascota', label: 'Mascota' }, { fragment: 'contacto', label: 'Contacto' }];
  toggleMenu(): void { this.setMenuOpen(!this.menuOpen()); }
  closeMenu(): void { this.setMenuOpen(false); }
  @HostListener('document:keydown.escape') onEscape(): void { this.closeMenu(); }
  @HostListener('window:resize') onResize(): void { if (window.innerWidth >= 680) this.closeMenu(); }
  private setMenuOpen(open: boolean): void { this.menuOpen.set(open); document.body.classList.toggle('nav-open', open); }
}
