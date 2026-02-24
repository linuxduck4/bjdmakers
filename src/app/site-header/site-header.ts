import { Component, effect, inject, Renderer2, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { UserService } from '../services/userService';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'site-header',
  imports: [MatSlideToggleModule, FormsModule, RouterLink],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  standalone: true
})
export class SiteHeader {
  private readonly _renderer = inject(Renderer2);
  private userService = inject(UserService);
  public darkMode = signal<boolean>(true);
  public theme = signal(localStorage.getItem('theme') || 'dark');

  constructor() {
    effect(() => this._setTheme());
  }

  private _setTheme() {
    localStorage.setItem('theme', this.theme());
    const colorScheme = this.theme() === 'dark' ? 'dark' : 'light';
    this._renderer.setProperty(
      document.body.style,
      'color-scheme',
      colorScheme
    );
    console.log(document.body.style);
    if (this.theme() === 'dark') {
      this._renderer.setProperty(
        document.body.style,
        'backgroundImage',
        'url(/images/bjd-hand-2.png)'
      );
      this._renderer.setProperty(
        document.body.style,
        'backgroundRepeat',
        'no-repeat'
      );
      this._renderer.setProperty(
        document.body.style,
        'backgroundPosition',
        'bottom 50px right 100px'
      );
      this._renderer.setProperty(
        document.body.style,
        'backgroundSize',
        '20%'
      );
    } else {
      this._renderer.setProperty(
        document.body.style,
        'backgroundBlendMode',
        'difference'
      );
    }
  }

  toggleTheme(): void {
    this.theme.set('light');
    this.userService.toggleUserTheme();
    if(this.userService.user.theme === 'light') {
      this.theme.set('light');
    } else {
      this.theme.set('dark');
    }
  }
}
