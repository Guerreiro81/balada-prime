import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from './navbar.component';

@Component({
  selector: 'app-eventos',
  imports: [FormsModule, RouterLink, MatIconModule, NavbarComponent],
  template: `
    <div class="public-page listing-page"><app-navbar /><main class="listing-main">
      <section class="listing-heading"><div><span class="hero-pill"><mat-icon>explore</mat-icon> DESCUBRA SEU PRÓXIMO ROLÊ</span><h1>Eventos para viver e lembrar</h1><p>Encontre festas públicas, eventos dos seus amigos e experiências perto de você.</p></div><a class="main-cta" routerLink="/dashboard">Criar evento <mat-icon>add</mat-icon></a></section>
      <section class="filters"><label><mat-icon>search</mat-icon><input placeholder="Buscar por nome, cidade ou tema..." [ngModel]="query()" (ngModelChange)="query.set($event)"></label>@for (category of categories; track category) { <button [class.active]="activeCategory() === category" (click)="activeCategory.set(category)">{{ category }}</button> }</section>
      <section class="listing-grid">
        @for (event of filtered(); track event.nome) {
          <article class="listing-card">
            <div class="listing-image" [style.background-image]="'linear-gradient(180deg, transparent, rgba(20,12,32,.55)), url(' + event.imagem + ')'"><span>{{ event.categoria }}</span><button aria-label="Salvar evento"><mat-icon>favorite</mat-icon></button></div>
            <div class="listing-body"><div class="listing-date"><strong>{{ event.dia }}</strong><span>{{ event.mes }}</span></div><div><h2>{{ event.nome }}</h2><p><mat-icon>location_on</mat-icon>{{ event.local }}</p><p><mat-icon>schedule</mat-icon>{{ event.hora }}</p></div></div>
            <footer><span><mat-icon>group</mat-icon>{{ event.pessoas }} pessoas vão</span><button>Ver evento <mat-icon>arrow_forward</mat-icon></button></footer>
          </article>
        } @empty { <div class="no-events"><mat-icon>event_busy</mat-icon><h2>Nenhum evento por aqui</h2><p>Tente outra categoria ou termo de busca.</p></div> }
      </section>
    </main></div>
  `,
  styleUrl: './public-pages.scss',
})
export class EventosComponent {
  readonly query = signal('');
  readonly activeCategory = signal('Todos');
  readonly categories = ['Todos', 'Festa', 'Churrasco', 'Música', 'Aniversário'];
  readonly events = [
    { nome: 'Sunset da Galera', categoria: 'Festa', dia: '20', mes: 'JUL', hora: '16:00', local: 'Campinas, SP', pessoas: 42, imagem: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=900&h=600&fit=crop' },
    { nome: 'Churras & Pagode', categoria: 'Churrasco', dia: '03', mes: 'AGO', hora: '12:00', local: 'Jundiaí, SP', pessoas: 31, imagem: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=900&h=600&fit=crop' },
    { nome: 'Noite Indie', categoria: 'Música', dia: '09', mes: 'AGO', hora: '21:00', local: 'São Paulo, SP', pessoas: 68, imagem: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900&h=600&fit=crop' },
    { nome: 'B-day da Marina', categoria: 'Aniversário', dia: '16', mes: 'AGO', hora: '19:30', local: 'Sorocaba, SP', pessoas: 27, imagem: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=900&h=600&fit=crop' },
    { nome: 'Pool Party 2000', categoria: 'Festa', dia: '23', mes: 'AGO', hora: '14:00', local: 'Valinhos, SP', pessoas: 54, imagem: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=900&h=600&fit=crop' },
    { nome: 'Samba no Quintal', categoria: 'Música', dia: '30', mes: 'AGO', hora: '17:00', local: 'Campinas, SP', pessoas: 39, imagem: 'https://images.unsplash.com/photo-1524650359799-842906ca1c06?w=900&h=600&fit=crop' },
  ];
  readonly filtered = computed(() => {
    const query = this.query().toLowerCase();
    return this.events.filter(event => (this.activeCategory() === 'Todos' || event.categoria === this.activeCategory()) && `${event.nome} ${event.local} ${event.categoria}`.toLowerCase().includes(query));
  });
}
