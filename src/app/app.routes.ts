import { Routes } from '@angular/router';
import { CadastroComponent, LoginComponent } from './auth.components';
import { DashboardComponent } from './dashboard.component';
import { EventosComponent } from './eventos.component';
import { HomeComponent } from './home.component';
import { PerfilComponent } from './perfil.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'PartyHub — Sua galera, seu rolê' },
  { path: 'login', component: LoginComponent, title: 'Entrar • PartyHub' },
  { path: 'cadastro', component: CadastroComponent, title: 'Criar conta • PartyHub' },
  { path: 'dashboard', component: DashboardComponent, title: 'Dashboard • PartyHub' },
  { path: 'eventos', component: EventosComponent, title: 'Explorar eventos • PartyHub' },
  { path: 'perfil', component: PerfilComponent, title: 'Perfil • PartyHub' },
  { path: '**', redirectTo: '' },
];
