import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent {
  isOpen = signal(false);
  deployStep = signal(0);
  deploying = signal(false);
  deployed = signal(false);

  constructor(public cs: CartService) {}

  toggle() { this.isOpen.update(v => !v); }

  startDeploy() {
    this.deploying.set(true);
    this.deployed.set(false);
    this.deployStep.set(0);
    const steps = [0,1,2,3,4];
    steps.forEach((s, i) => {
      setTimeout(() => {
        this.deployStep.set(s + 1);
        if (s === 4) {
          this.deploying.set(false);
          this.deployed.set(true);
          const w = window as any;
          if (w.showToast) w.showToast('🚀 SITE_DEPLOYED — yoursite.com is now LIVE!', '◉');
        }
      }, (i + 1) * 700);
    });
  }

  deploySteps = [
    'Connecting to deployment network...',
    'Uploading assets to CDN...',
    'Issuing SSL certificate...',
    'Configuring DNS records...',
    'LIVE — Your site is online!'
  ];
}
