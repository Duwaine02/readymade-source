import { Injectable, signal } from '@angular/core';

export interface Product {
  id: number;
  title: string;
  subtitle: string;
  desc: string;
  price: number;
  originalPrice?: number;
  category: string;
  tags: string[];
  icon: string;
  color: string;
  accentColor: string;
  features: string[];
  techStack: string[];
  popular?: boolean;
  new?: boolean;
  rating: number;
  sales: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private _products: Product[] = [
    { id:1, title:'NEXUS STORE', subtitle:'AI-Powered Ecommerce', desc:'Generative AI product descriptions, AR preview mode, one-click checkout, crypto payments ready.', price:79, originalPrice:149, category:'ecommerce', tags:['ecom','pwa'], icon:'⬡', color:'#00ffc8', accentColor:'rgba(0,255,200,0.1)', features:['AR product preview','AI copywriting','Crypto pay','Inventory AI'], techStack:['Angular','Stripe','Three.js','GPT'], popular:true, rating:4.9, sales:847 },
    { id:2, title:'PULSE PWA', subtitle:'Social Link Hub App', desc:'Install-to-homescreen link hub with animated profile, NFC tap-to-share, live visitor counter.', price:35, category:'pwa', tags:['pwa'], icon:'◈', color:'#ff0080', accentColor:'rgba(255,0,128,0.1)', features:['NFC share','Live stats','Installable','Push alerts'], techStack:['Angular','PWA','WebNFC','Firebase'], new:true, rating:4.8, sales:423 },
    { id:3, title:'VOID FOLIO', subtitle:'Dark Immersive Portfolio', desc:'Particle physics canvas, WebGL shader background, magnetic cursor, scroll-triggered 3D reveals.', price:49, category:'portfolio', tags:['portfolio'], icon:'◉', color:'#a855f7', accentColor:'rgba(168,85,247,0.1)', features:['WebGL shaders','Particle canvas','3D reveals','Magnetic cursor'], techStack:['Angular','Three.js','GSAP','WebGL'], popular:true, rating:5.0, sales:612 },
    { id:4, title:'ORBIT LAUNCH', subtitle:'SaaS Landing Machine', desc:'Conversion-optimised SaaS landing with split-test blocks, heatmap-ready, animated metrics.', price:55, category:'landing', tags:['landing'], icon:'◎', color:'#ff6b00', accentColor:'rgba(255,107,0,0.1)', features:['A/B blocks','Heatmap hooks','Animated KPIs','Lead capture'], techStack:['Angular','Hotjar','Mailchimp','Analytics'], rating:4.7, sales:334 },
    { id:5, title:'FEAST OS', subtitle:'Restaurant Command Centre', desc:'Real-time table reservations, QR menu builder, kitchen display system, loyalty PWA all in one.', price:89, category:'restaurant', tags:['restaurant','pwa'], icon:'⬟', color:'#f59e0b', accentColor:'rgba(245,158,11,0.1)', features:['Live reservations','QR menu','Kitchen display','Loyalty app'], techStack:['Angular','Socket.io','PWA','Realtime DB'], rating:4.9, sales:289 },
    { id:6, title:'SIGNAL BLOG', subtitle:'Next-Gen Content Platform', desc:'Voice-to-post, reader heatmaps, AI summariser widget, Web3 tip-jar integration.', price:39, category:'blog', tags:['blog'], icon:'◫', color:'#06b6d4', accentColor:'rgba(6,182,212,0.1)', features:['Voice posting','AI summaries','Reader heatmaps','Web3 tips'], techStack:['Angular','Web Speech','IPFS','AI'], rating:4.6, sales:198 },
    { id:7, title:'STACK AGENCY', subtitle:'Digital Agency Showroom', desc:'Project 3D carousel, client portal login, proposal generator, live chat bubble with bot.', price:99, category:'portfolio', tags:['portfolio','landing'], icon:'▣', color:'#10b981', accentColor:'rgba(16,185,129,0.1)', features:['3D carousel','Client portal','Proposal gen','AI chat'], techStack:['Angular','Node','Three.js','OpenAI'], new:true, rating:4.8, sales:156 },
    { id:8, title:'CIPHER APP', subtitle:'SaaS Dashboard PWA', desc:'Dark analytics dashboard PWA with real-time charts, role-based access, offline data sync.', price:119, originalPrice:199, category:'pwa', tags:['pwa','ecom'], icon:'⬢', color:'#00ffc8', accentColor:'rgba(0,255,200,0.1)', features:['Real-time charts','RBAC','Offline sync','Data export'], techStack:['Angular','D3.js','PWA','IndexedDB'], popular:true, rating:4.9, sales:521 },
  ];

  products = signal<Product[]>(this._products);
  selectedProduct = signal<Product | null>(null);
  activeFilter = signal<string>('all');
  cartCount = signal<number>(0);
  isModalOpen = signal<boolean>(false);

  get filteredProducts() {
    const f = this.activeFilter();
    return f === 'all' ? this._products : this._products.filter(p => p.tags.includes(f));
  }

  setFilter(f: string) { this.activeFilter.set(f); }
  openProduct(p: Product) { this.selectedProduct.set(p); this.isModalOpen.set(true); }
  closeModal() { this.isModalOpen.set(false); }
  addToCart() { this.cartCount.update(c => c + 1); this.closeModal(); }
}
