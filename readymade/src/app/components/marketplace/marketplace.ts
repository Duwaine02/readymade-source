import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from '../product-card/product-card';
import { ProductService, Product } from '../../services/product';

@Component({
  selector: 'app-marketplace',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './marketplace.html',
  styleUrl: './marketplace.scss'
})
export class MarketplaceComponent {
  filters = [
    { key: 'all', label: 'ALL_SYSTEMS' },
    { key: 'pwa', label: 'PWA_APPS' },
    { key: 'ecom', label: 'ECOMMERCE' },
    { key: 'portfolio', label: 'PORTFOLIO' },
    { key: 'landing', label: 'LANDING' },
    { key: 'restaurant', label: 'RESTAURANT' },
    { key: 'blog', label: 'BLOG' },
  ];
  constructor(public ps: ProductService) {}
  get products() { return this.ps.filteredProducts; }
  trackById(_: number, p: Product) { return p.id; }
}
