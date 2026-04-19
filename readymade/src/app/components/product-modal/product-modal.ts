import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-product-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-modal.html',
  styleUrl: './product-modal.scss'
})
export class ProductModalComponent {
  constructor(public ps: ProductService, public cs: CartService) {}

  addToCart() {
    const p = this.ps.selectedProduct();
    if (!p) return;
    this.cs.add(p);
    this.ps.closeModal();
    const w = window as any;
    if (w.showToast) w.showToast(`✓ ${p.title} added to cart`, '⬡');
  }

  preview() {
    const w = window as any;
    if (w.showToast) w.showToast('◉ Live preview opening...', '◎');
  }

  closeOnBg(e: MouseEvent) {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.ps.closeModal();
  }
}
