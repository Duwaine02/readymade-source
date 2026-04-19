import { Component, OnInit, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent implements AfterViewInit {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  typed = '';
  fullText = 'YOUR SITE. LIVE. NOW.';
  counter = { sites: 0, users: 0, domains: 0 };
  metrics = [
    { label: 'TEMPLATES_ONLINE', value: 4800, suffix: '+', key: 'sites' },
    { label: 'SITES_DEPLOYED', value: 62000, suffix: '+', key: 'users' },
    { label: 'DOMAINS_CLAIMED', value: 38000, suffix: '+', key: 'domains' },
  ];

  ngAfterViewInit() {
    this.typeText();
    this.animateCounters();
    this.initCanvas();
  }

  typeText() {
    let i = 0;
    const t = setInterval(() => {
      this.typed = this.fullText.slice(0, ++i);
      if (i >= this.fullText.length) clearInterval(t);
    }, 60);
  }

  animateCounters() {
    this.metrics.forEach(m => {
      let current = 0;
      const step = m.value / 80;
      const t = setInterval(() => {
        current = Math.min(current + step, m.value);
        (this.counter as any)[m.key] = Math.floor(current).toLocaleString();
        if (current >= m.value) clearInterval(t);
      }, 20);
    });
  }

  initCanvas() {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const particles: any[] = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.6 + 0.2,
        color: Math.random() > 0.7 ? '#ff0080' : '#00ffc8'
      });
    }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2,'0');
        ctx.fill();
      });
      // Draw connections
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0,255,200,${0.08 * (1 - d/100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener('resize', () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    });
  }

  scrollTo(id: string) { document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); }
  getCounterVal(key: string): string { return (this.counter as any)[key] || '0'; }
}
