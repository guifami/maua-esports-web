import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { faKey, faUser } from '@fortawesome/free-solid-svg-icons';
import { Session } from '../../state/session';
import { Alerts } from '../../ui/alerts';
import { LineField } from '../../ui/line-field';

@Component({
  selector: 'app-login',
  imports: [LineField, ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="signIn()">
      <h1>Login</h1>
      <app-line-field
        name="login"
        label="Usuário"
        autocomplete="username"
        [icon]="icons.user"
        [control]="form.controls.login"
      />
      <app-line-field
        name="password"
        label="Senha"
        type="password"
        autocomplete="current-password"
        [icon]="icons.key"
        [control]="form.controls.password"
      />
      <button type="submit" [disabled]="loading()">Entrar</button>
    </form>
  `,
  styleUrl: '../card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  private readonly session = inject(Session);
  private readonly alerts = inject(Alerts);
  private readonly router = inject(Router);

  protected readonly icons = { user: faUser, key: faKey };
  protected readonly loading = signal(false);
  protected readonly form = inject(FormBuilder).nonNullable.group({ login: '', password: '' });

  protected async signIn(): Promise<void> {
    this.loading.set(true);
    const accepted = await this.session.signIn(this.form.getRawValue());
    this.loading.set(false);
    await (accepted
      ? this.router.navigate(['/home'])
      : this.alerts.error('Usuário ou senha inválidos.'));
  }
}
