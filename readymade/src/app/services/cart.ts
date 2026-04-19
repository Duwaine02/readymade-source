import { Injectable, signal, computed } from '@angular/core';
import { Product } from './product';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  items = signal<CartItem[]>([]);
  isOpen = signal(false);

  total = computed(() =>
    this.items().reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  );
  count = computed(() =>
    this.items().reduce((sum, i) => sum + i.quantity, 0)
  );

  add(product: Product) {
    const existing = this.items().find(i => i.product.id === product.id);
    if (existing) {
      this.items.update(items => items.map(i =>
        i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
      ));
    } else {
      this.items.update(items => [...items, { product, quantity: 1 }]);
    }
    this.isOpen.set(true);
  }

  remove(productId: number) {
    this.items.update(items => items.filter(i => i.product.id !== productId));
  }

  clear() { this.items.set([]); }
  toggle() { this.isOpen.update(v => !v); }
  close() { this.isOpen.set(false); }
}
