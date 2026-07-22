import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  template: `
    <header class="public-nav">
      <a class="public-brand" routerLink="/">
        <span class="public-mark"><i></i><i></i><i></i></span>
        <strong>Party<span>Hub</span></strong>
      </a>
      <nav aria-label="Navegação pública">
        <a routerLink="/eventos" routerLinkActive="active">Explorar eventos</a>
        <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
        <a routerLink="/perfil" routerLinkActive="active">Perfil</a>
      </nav>
      <div class="public-actions">
        <a class="login-link" routerLink="/login">Entrar</a>
        <a class="nav-cta" routerLink="/cadastro">Criar conta</a>
      </div>
    </header>
  `,
  styleUrl: './public-pages.scss',
})
export class NavbarComponent {}
