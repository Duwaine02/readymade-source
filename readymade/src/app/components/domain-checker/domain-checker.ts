import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface DomainResult {
  domain: string;
  available: boolean;
  price: number;
  tld: string;
}

@Component({
  selector: 'app-domain-checker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './domain-checker.html',
  styleUrl: './domain-checker.scss'
})
export class DomainCheckerComponent {
  query = '';
  checking = signal(false);
  results = signal<DomainResult[]>([]);
  searched = signal(false);
  tlds = ['.com', '.co', '.app', '.io', '.store', '.dev', '.net'];

  // Simulate domain availability
  check() {
    if (!this.query.trim()) return;
    this.checking.set(true);
    this.results.set([]);
    this.searched.set(false);

    const name = this.query.replace(/\..+$/, '').toLowerCase().replace(/[^a-z0-9-]/g, '');

    setTimeout(() => {
      const res: DomainResult[] = this.tlds.map(tld => ({
        domain: name + tld,
        available: Math.random() > 0.35,
        price: tld === '.com' ? 12 : tld === '.io' ? 35 : tld === '.app' ? 18 : tld === '.store' ? 8 : tld === '.dev' ? 14 : 10,
        tld
      }));
      // Always make .com available-ish for demo
      res[0].available = Math.random() > 0.2;
      this.results.set(res);
      this.checking.set(false);
      this.searched.set(true);
    }, 1400);
  }

  claim(d: DomainResult) {
    const w = window as any;
    if (w.showToast) w.showToast(`✓ ${d.domain} CLAIMED — add to cart to finalise`, '🌐');
  }
}
