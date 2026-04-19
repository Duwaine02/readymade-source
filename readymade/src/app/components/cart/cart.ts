import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartComponent {
  constructor(public cs: CartService) {}

  checkout() {
    const w = window as any;
    if (w.showToast) w.showToast('🔐 CHECKOUT_INIT — Payment gateway connecting...', '⬡');
    setTimeout(() => {
      if (w.showToast) w.showToast('✓ ORDER_CONFIRMED — Check your email for download links', '◈');
      this.cs.clear();
      this.cs.close();
    }, 2000);
  }
}
