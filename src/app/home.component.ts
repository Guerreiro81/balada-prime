import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from './navbar.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatIconModule, NavbarComponent],
  template: `
    <div class="public-page home-page">
      <app-navbar />
      <main>
        <section class="hero">
          <div class="hero-copy">
            <span class="hero-pill"><mat-icon>celebration</mat-icon> A festa começa muito antes do grande dia</span>
            <h1>Sua galera. Seu rolê.<br><em>Tudo em um só lugar.</em></h1>
            <p>Organize convidados, vaquinha, tarefas, fotos e a playlist da festa sem depender de cinco aplicativos diferentes.</p>
            <div class="hero-actions">
              <a class="main-cta" routerLink="/cadastro">Criar meu primeiro evento <mat-icon>arrow_forward</mat-icon></a>
              <a class="watch-link" routerLink="/dashboard"><span><mat-icon>play_arrow</mat-icon></span> Ver demonstração</a>
            </div>
            <div class="social-proof">
              <div class="proof-avatars">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop" alt="Usuária">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop" alt="Usuário">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop" alt="Usuária">
              </div>
              <p><strong>+12 mil festeiros</strong><span>já organizaram rolês por aqui</span></p>
            </div>
          </div>
          <div class="hero-visual">
            <div class="hero-photo"></div>
            <article class="float-card guest-card"><span class="float-icon coral"><mat-icon>group</mat-icon></span><div><small>CONVIDADOS</small><strong>42 confirmados</strong></div><span class="trend">+8 hoje</span></article>
            <article class="float-card money-card"><div><small>VAQUINHA DO ROLÊ</small><strong>R$ 3.240</strong><span>de R$ 5.000</span></div><div class="circle-progress">65%</div></article>
            <article class="float-card music-card"><img src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=90&h=90&fit=crop" alt="Música"><div><small>TOCANDO AGORA</small><strong>Boas vibrações</strong></div><mat-icon>equalizer</mat-icon></article>
          </div>
        </section>
        <section class="feature-strip">
          <article><span><mat-icon>account_balance_wallet</mat-icon></span><div><strong>Vaquinha sem confusão</strong><p>Meta, contribuições e gastos transparentes para todo mundo.</p></div></article>
          <article><span><mat-icon>checklist</mat-icon></span><div><strong>Cada um faz sua parte</strong><p>Divida tarefas e veja quem vai levar cada item da festa.</p></div></article>
          <article><span><mat-icon>music_note</mat-icon></span><div><strong>A playlist é da galera</strong><p>Todos sugerem, votam e montam juntos a trilha do rolê.</p></div></article>
        </section>
      </main>
    </div>
  `,
  styleUrl: './public-pages.scss',
})
export class HomeComponent {}
