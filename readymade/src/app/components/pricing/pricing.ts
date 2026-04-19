import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-pricing', standalone: true, imports: [CommonModule], templateUrl: './pricing.html', styleUrl: './pricing.scss' })
export class PricingComponent {
  plans = [
    { id:'INIT', price:29, period:'ONE_TIME', color:'#8899cc', features:['1 template (full source)','1 FREE domain (1yr)','One-click deploy','SSL + CDN','6mo support','Commercial use'], cta:'INITIALIZE' },
    { id:'CORE', price:79, period:'ONE_TIME', color:'#00ffc8', features:['5 templates','1 FREE domain (1yr)','PWA build included','Priority deploy','1yr support','Commercial + resell x3','White-label allowed'], cta:'ACQUIRE_CORE', hot:true },
    { id:'APEX', price:199, period:'ONE_TIME', color:'#ff0080', features:['UNLIMITED templates','5 FREE domains (1yr)','All PWA apps','Dedicated deployer','Lifetime updates','Unlimited resell rights','Agency white-label','Source code forever'], cta:'GO_APEX' },
  ];
  toast(msg: string) { const w = window as any; if(w.showToast) w.showToast(msg, '⬡'); }
}
