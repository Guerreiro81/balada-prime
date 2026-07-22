import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { NavbarComponent } from './navbar.component';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink, MatIconModule, NavbarComponent],
  template: `
    <div class="public-page auth-page"><app-navbar /><main class="auth-main">
      <section class="auth-card">
        <div class="auth-heading"><span><mat-icon>waving_hand</mat-icon></span><h1>Que bom ter você de volta!</h1><p>Entre para continuar organizando seus rolês.</p></div>
        <form (submit)="$event.preventDefault(); submit()">
          <label>E-mail<div class="field"><mat-icon>mail</mat-icon><input type="email" name="email" [(ngModel)]="email" placeholder="voce@email.com" required></div></label>
          <label>Senha<div class="field"><mat-icon>lock</mat-icon><input [type]="showPassword() ? 'text' : 'password'" name="password" [(ngModel)]="password" placeholder="Sua senha" required><button type="button" (click)="togglePassword()"><mat-icon>{{ showPassword() ? 'visibility_off' : 'visibility' }}</mat-icon></button></div></label>
          <div class="form-row"><label class="check-row"><input type="checkbox"> Lembrar de mim</label><a href="#" (click)="$event.preventDefault()">Esqueci minha senha</a></div>
          @if (error()) { <p class="form-error"><mat-icon>error</mat-icon>{{ error() }}</p> }
          <button class="auth-submit">Entrar <mat-icon>arrow_forward</mat-icon></button>
        </form>
        <p class="auth-switch">Ainda não tem conta? <a routerLink="/cadastro">Cadastre-se grátis</a></p>
      </section>
      <aside class="auth-aside"><div><span class="quote-mark">“</span><blockquote>Organizamos o aniversário inteiro por aqui. Ninguém esqueceu nada e a playlist ficou perfeita!</blockquote><div class="quote-user"><img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="Marina"><span><strong>Marina Alves</strong><small>Organizadora de 8 eventos</small></span></div></div></aside>
    </main></div>
  `,
  styleUrl: './public-pages.scss',
})
export class LoginComponent {
  email = '';
  password = '';
  readonly showPassword = signal(false);
  readonly error = signal('');
  constructor(private readonly router: Router) {}
  togglePassword(): void { this.showPassword.update(value => !value); }
  submit(): void {
    if (!this.email.includes('@') || this.password.length < 4) { this.error.set('Preencha um e-mail e uma senha válidos.'); return; }
    localStorage.setItem('partyhub-user', JSON.stringify({ email: this.email, nome: 'Bia Martins' }));
    void this.router.navigateByUrl('/dashboard');
  }
}

@Component({
  selector: 'app-cadastro',
  imports: [FormsModule, RouterLink, MatIconModule, NavbarComponent],
  template: `
    <div class="public-page auth-page"><app-navbar /><main class="register-main">
      <section class="register-card">
        <div class="auth-heading compact"><span><mat-icon>celebration</mat-icon></span><h1>Crie sua conta</h1><p>Seu próximo rolê inesquecível começa aqui.</p></div>
        <form class="register-form" (submit)="$event.preventDefault(); submit()">
          <div class="photo-upload"><span><mat-icon>add_a_photo</mat-icon></span><div><strong>Foto de perfil</strong><small>JPG ou PNG, até 5 MB</small></div><button type="button">Escolher foto</button></div>
          <div class="two-fields"><label>Nome<input name="nome" [(ngModel)]="nome" placeholder="Seu nome" required></label><label>Sobrenome<input name="sobrenome" [(ngModel)]="sobrenome" placeholder="Sobrenome" required></label></div>
          <div class="two-fields"><label>Usuário<input name="usuario" [(ngModel)]="usuario" placeholder="&#64;seuusuario" required></label><label>E-mail<input type="email" name="email" [(ngModel)]="email" placeholder="voce@email.com" required></label></div>
          <div class="two-fields"><label>Senha<input type="password" name="senha" [(ngModel)]="senha" placeholder="Mínimo 6 caracteres" required></label><label>Confirmar senha<input type="password" name="confirmacao" [(ngModel)]="confirmacao" placeholder="Repita a senha" required></label></div>
          <label class="terms"><input type="checkbox" name="termos" [(ngModel)]="termos"> Concordo com os <a href="#">Termos de Uso</a> e a <a href="#">Política de Privacidade</a>.</label>
          @if (error()) { <p class="form-error"><mat-icon>error</mat-icon>{{ error() }}</p> }
          <button class="auth-submit">Criar minha conta <mat-icon>arrow_forward</mat-icon></button>
        </form>
        <p class="auth-switch">Já tem uma conta? <a routerLink="/login">Entrar</a></p>
      </section>
    </main></div>
  `,
  styleUrl: './public-pages.scss',
})
export class CadastroComponent {
  nome = ''; sobrenome = ''; usuario = ''; email = ''; senha = ''; confirmacao = ''; termos = false;
  readonly error = signal('');
  constructor(private readonly router: Router) {}
  submit(): void {
    if (!this.nome || !this.email.includes('@') || this.senha.length < 6) { this.error.set('Revise os campos obrigatórios. A senha deve ter 6 caracteres.'); return; }
    if (this.senha !== this.confirmacao) { this.error.set('As senhas não coincidem.'); return; }
    if (!this.termos) { this.error.set('Aceite os termos para continuar.'); return; }
    localStorage.setItem('partyhub-user', JSON.stringify({ nome: `${this.nome} ${this.sobrenome}`, email: this.email, usuario: this.usuario }));
    void this.router.navigateByUrl('/dashboard');
  }
}
