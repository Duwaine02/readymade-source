import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-testimonials', standalone: true, imports: [CommonModule], templateUrl: './testimonials.html', styleUrl: './testimonials.scss' })
export class TestimonialsComponent {
  reviews = [
    { handle: '@thabo.dev', role: 'Streetwear brand', text: 'Bought the NEXUS STORE template Friday night. By Saturday morning my store was live and had its first sale. No joke — 60 seconds to deploy.', color: '#00ffc8', init: 'TM' },
    { handle: '@siya.snaps', role: 'Photographer', text: 'The VOID FOLIO portfolio is insane. WebGL background, magnetic cursor, the whole thing. My clients think I paid $10k for it.', color: '#ff0080', init: 'SK' },
    { handle: '@amara.eats', role: 'Restaurant owner', text: 'FEAST OS has live reservations, a QR menu AND a loyalty PWA. All in one template. My regulars love the app.', color: '#a855f7', init: 'AN' },
  ];
}
