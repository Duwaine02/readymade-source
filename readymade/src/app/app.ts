import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar';
import { HeroComponent } from './components/hero/hero';
import { HowItWorksComponent } from './components/how-it-works/how-it-works';
import { MarketplaceComponent } from './components/marketplace/marketplace';
import { DomainCheckerComponent } from './components/domain-checker/domain-checker';
import { PricingComponent } from './components/pricing/pricing';
import { TestimonialsComponent } from './components/testimonials/testimonials';
import { FooterComponent } from './components/footer/footer';
import { ProductModalComponent } from './components/product-modal/product-modal';
import { CartComponent } from './components/cart/cart';
import { DashboardComponent } from './components/dashboard/dashboard';
import { InstallPromptComponent } from './components/install-prompt/install-prompt';
import { PwaService } from './services/pwa';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    HowItWorksComponent,
    MarketplaceComponent,
    DomainCheckerComponent,
    PricingComponent,
    TestimonialsComponent,
    FooterComponent,
    ProductModalComponent,
    CartComponent,
    DashboardComponent,
    InstallPromptComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  cx = 0; cy = 0; dx = 0; dy = 0; hovering = false;
  toastMsg = ''; toastIcon = '⚡';
  private toastTimer: any;

  constructor(private pwa: PwaService) {}

  ngOnInit() {
    this.pwa.init();
    (window as any)['showToast'] = (msg: string, icon = '⚡') => this.toast(msg, icon);
    setTimeout(() => this.toast('// SYSTEM_ONLINE — WELCOME TO READYMADE.COM', '◈'), 1200);
  }

  @HostListener('mousemove', ['$event'])
  onMouse(e: MouseEvent) {
    this.dx = e.clientX; this.dy = e.clientY;
    requestAnimationFrame(() => { this.cx = e.clientX; this.cy = e.clientY; });
    const el = document.elementFromPoint(e.clientX, e.clientY);
    this.hovering = !!(el?.closest('button, a, [data-hover], input'));
  }

  toast(msg: string, icon = '⚡') {
    this.toastMsg = msg; this.toastIcon = icon;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMsg = '', 3800);
  }
}
