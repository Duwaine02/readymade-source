import { Component, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent {
  scrolled = signal(false);
  mobileOpen = signal(false);
  time = signal('');

  constructor(public ps: ProductService, public cs: CartService) {
    setInterval(() => {
      const n = new Date();
      this.time.set(n.toTimeString().slice(0, 8));
    }, 1000);
  }

  @HostListener('window:scroll')
  onScroll() { this.scrolled.set(window.scrollY > 40); }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    this.mobileOpen.set(false);
  }
}
