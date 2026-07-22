import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from './navbar.component';

@Component({
  selector: 'app-perfil',
  imports: [RouterLink, MatIconModule, NavbarComponent],
  template: `
    <div class="public-page profile-page"><app-navbar /><main class="profile-main">
      <section class="profile-hero">
        <div class="profile-cover"></div>
        <div class="profile-info"><img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=240&h=240&fit=crop" alt="Bia Martins"><div class="profile-copy"><div><h1>Bia Martins <mat-icon>verified</mat-icon></h1><span>&#64;biamartins • Campinas, SP</span></div><p>Especialista em juntar a galera, criar playlists duvidosas e nunca deixar faltar gelo. 🎉</p></div><button><mat-icon>edit</mat-icon> Editar perfil</button></div>
      </section>
      <section class="profile-stats"><div><strong>248</strong><span>Amigos</span></div><div><strong>12</strong><span>Eventos criados</span></div><div><strong>37</strong><span>Eventos participados</span></div><div><strong>6</strong><span>Medalhas</span></div></section>
      <div class="profile-grid"><section class="profile-panel"><div class="profile-title"><h2>Próximos eventos</h2><a routerLink="/eventos">Ver todos</a></div><article class="profile-event"><div style="background-image:url('https://images.unsplash.com/photo-1531058020387-3be344556be6?w=300&h=200&fit=crop')"></div><span><small>20 JUL • 16:00</small><strong>Sunset da Galera</strong><p><mat-icon>location_on</mat-icon>Casa do Rafa, Campinas</p></span><mat-icon>chevron_right</mat-icon></article><article class="profile-event"><div style="background-image:url('https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=300&h=200&fit=crop')"></div><span><small>03 AGO • 12:00</small><strong>Churras & Pagode</strong><p><mat-icon>location_on</mat-icon>Jundiaí, SP</p></span><mat-icon>chevron_right</mat-icon></article></section>
        <section class="profile-panel badges"><div class="profile-title"><h2>Medalhas</h2><span>6 conquistadas</span></div><div class="badge-grid"><article><span>🎉</span><strong>Mestre dos rolês</strong><small>10 eventos criados</small></article><article><span>🎧</span><strong>DJ da galera</strong><small>50 músicas sugeridas</small></article><article><span>🤝</span><strong>Amigo presente</strong><small>30 presenças</small></article><article><span>💸</span><strong>Mão aberta</strong><small>10 contribuições</small></article></div></section>
      </div>
    </main></div>
  `,
  styleUrl: './public-pages.scss',
})
export class PerfilComponent {}
