import { Component, AfterViewInit, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './how-it-works.html',
  styleUrl: './how-it-works.scss'
})
export class HowItWorksComponent implements AfterViewInit {
  @ViewChildren('step') steps!: QueryList<ElementRef>;
  steps_data = [
    { num: '01', icon: '◈', title: 'SCAN_MARKETPLACE', sub: 'Browse templates', desc: 'Navigate 4,800+ production-ready sites filtered by category, stack, or vibe. Every template ships with full source code.', color: '#00ffc8', tag: 'INPUT' },
    { num: '02', icon: '⬡', title: 'ACQUIRE_ASSET', sub: 'Buy & download instantly', desc: 'One payment. Instant ZIP download. Includes source code, assets, setup docs, and your free domain claim token.', color: '#ff0080', tag: 'PROCESS' },
    { num: '03', icon: '▣', title: 'CLAIM_DOMAIN', sub: 'Your free domain', desc: 'Redeem your free .com, .app, .io or .co domain with every purchase. Connected in 3 clicks — no DNS config needed.', color: '#a855f7', tag: 'PROCESS' },
    { num: '04', icon: '◉', title: 'EXECUTE_LAUNCH', sub: 'One click = live', desc: 'Hit the single launch button in your ReadyMade dashboard. SSL, CDN, DNS — all auto-configured. You\'re live in 60 seconds.', color: '#ff6b00', tag: 'OUTPUT' },
  ];
  ngAfterViewInit() {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.15 });
    this.steps.forEach(s => obs.observe(s.nativeElement));
  }
}
