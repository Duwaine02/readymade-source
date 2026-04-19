import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PwaService } from '../../services/pwa';

@Component({
  selector: 'app-install-prompt',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './install-prompt.html',
  styleUrl: './install-prompt.scss'
})
export class InstallPromptComponent implements OnInit {
  visible = false;
  dismissed = false;

  constructor(public pwa: PwaService) {}

  ngOnInit() {
    setTimeout(() => {
      if (this.pwa.canInstall() && !this.dismissed) {
        this.visible = true;
      }
    }, 4000);
  }

  async install() {
    const ok = await this.pwa.install();
    if (ok) {
      this.visible = false;
      const w = window as any;
      if (w.showToast) w.showToast('✓ READYMADE INSTALLED — Find it on your home screen!', '◈');
    }
  }

  dismiss() { this.visible = false; this.dismissed = true; }
}
