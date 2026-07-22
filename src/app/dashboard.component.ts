import { CommonModule, registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { Evento, ItemChecklist, Musica, Usuario } from './models';

registerLocaleData(localePt);

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  readonly activeNav = signal('Visão geral');
  readonly darkMode = signal(false);
  readonly mobileMenu = signal(false);
  readonly searchTerm = signal('');
  readonly toast = signal('');
  readonly taskDraft = signal('');
  readonly arrecadado = signal(3240);
  readonly meta = 5000;

  readonly navigation = [
    { label: 'Visão geral', icon: 'grid_view' },
    { label: 'Meus eventos', icon: 'calendar_month', count: 3 },
    { label: 'Convites', icon: 'mail', count: 4 },
    { label: 'Amigos', icon: 'group' },
    { label: 'Explorar', icon: 'explore' },
  ];

  readonly tools = [
    { label: 'Vaquinha', icon: 'account_balance_wallet' },
    { label: 'Checklist', icon: 'checklist' },
    { label: 'Playlist', icon: 'music_note' },
    { label: 'Álbum', icon: 'photo_library' },
  ];

  readonly people: Usuario[] = [
    { id: 1, nome: 'Marina', usuario: '@marina', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop', online: true },
    { id: 2, nome: 'Rafael', usuario: '@rafa', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop', online: true },
    { id: 3, nome: 'Lívia', usuario: '@livia', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop', online: true },
    { id: 4, nome: 'Caio', usuario: '@caio', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop', online: false },
  ];

  readonly events: Evento[] = [
    {
      id: 1, nome: 'Sunset da Galera', categoria: 'POOL PARTY', data: '20 JUL', horario: '16:00',
      local: 'Casa do Rafa • Campinas', imagem: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=900&h=600&fit=crop',
      participantes: this.people.slice(0, 4), destaque: 'Em 7 dias'
    },
    {
      id: 2, nome: 'Arraiá da Firma', categoria: 'FESTA JUNINA', data: '27 JUL', horario: '19:30',
      local: 'Quintal 88 • São Paulo', imagem: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=900&h=600&fit=crop',
      participantes: this.people.slice(1, 4), vagas: 8
    },
    {
      id: 3, nome: 'Churras & Pagode', categoria: 'CHURRASCO', data: '03 AGO', horario: '12:00',
      local: 'Chácara Boa Vista • Jundiaí', imagem: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=900&h=600&fit=crop',
      participantes: this.people.slice(0, 3), vagas: 12
    }
  ];

  readonly tasks = signal<ItemChecklist[]>([
    { id: 1, titulo: 'Comprar gelo e bebidas', responsavel: 'Marina', concluido: true },
    { id: 2, titulo: 'Confirmar o DJ', responsavel: 'Rafael', concluido: true },
    { id: 3, titulo: 'Buscar as luzes', responsavel: 'Caio', concluido: false },
    { id: 4, titulo: 'Encomendar os salgados', responsavel: 'Você', concluido: false },
  ]);

  readonly songs = signal<Musica[]>([
    { id: 1, titulo: 'Tá OK', artista: 'Dennis & Kevin O Chris', capa: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=120&h=120&fit=crop', votos: 24 },
    { id: 2, titulo: 'Zona de Perigo', artista: 'Léo Santana', capa: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=120&h=120&fit=crop', votos: 18 },
    { id: 3, titulo: 'Nosso Primeiro Beijo', artista: 'Gloria Groove', capa: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=120&h=120&fit=crop', votos: 15 },
  ]);

  readonly filteredEvents = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    return query
      ? this.events.filter(event => `${event.nome} ${event.categoria} ${event.local}`.toLowerCase().includes(query))
      : this.events;
  });

  readonly completedTasks = computed(() => this.tasks().filter(task => task.concluido).length);
  readonly progress = computed(() => Math.round((this.arrecadado() / this.meta) * 100));

  constructor(private readonly router: Router) {
    const storedTheme = localStorage.getItem('partyhub-theme');
    this.darkMode.set(storedTheme === 'dark');
  }

  navigate(label: string): void {
    this.activeNav.set(label);
    this.mobileMenu.set(false);
    const routes: Record<string, string> = {
      'Meus eventos': '/eventos',
      'Explorar': '/eventos',
      'Perfil': '/perfil',
    };
    if (routes[label]) {
      void this.router.navigateByUrl(routes[label]);
      return;
    }
    if (label !== 'Visão geral') this.notify(`${label} estará disponível na próxima etapa.`);
  }

  toggleTheme(): void {
    this.darkMode.update(value => !value);
    localStorage.setItem('partyhub-theme', this.darkMode() ? 'dark' : 'light');
  }

  toggleTask(id: number): void {
    this.tasks.update(tasks => tasks.map(task => task.id === id ? { ...task, concluido: !task.concluido } : task));
  }

  addTask(): void {
    const title = this.taskDraft().trim();
    if (!title) return;
    this.tasks.update(tasks => [...tasks, { id: Date.now(), titulo: title, responsavel: 'Você', concluido: false }]);
    this.taskDraft.set('');
    this.notify('Tarefa adicionada ao checklist!');
  }

  vote(songId: number): void {
    this.songs.update(songs => songs.map(song => song.id === songId
      ? { ...song, votos: song.votos + (song.votada ? -1 : 1), votada: !song.votada }
      : song));
  }

  contribute(): void {
    this.arrecadado.update(value => Math.min(this.meta, value + 50));
    this.notify('R$ 50 adicionados à simulação da vaquinha!');
  }

  notify(message: string): void {
    this.toast.set(message);
    window.setTimeout(() => this.toast.set(''), 2800);
  }
}
