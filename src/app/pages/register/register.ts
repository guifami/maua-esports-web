import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { faEnvelope, faKey, faUser } from '@fortawesome/free-solid-svg-icons';
import { problemWith } from '../../domain/account';
import { AccountGateway } from '../../ports/account-gateway';
import { Alerts } from '../../ui/alerts';
import { LineField } from '../../ui/line-field';

@Component({
  selector: 'app-register',
  imports: [LineField, ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="register()">
      <h1>Cadastro</h1>
      <app-line-field
        name="login"
        label="Usuário"
        autocomplete="username"
        [icon]="icons.user"
        [control]="form.controls.login"
      />
      <app-line-field
        name="email"
        label="E-mail"
        type="email"
        autocomplete="email"
        [icon]="icons.envelope"
        [control]="form.controls.email"
      />
      <app-line-field
        name="password"
        label="Senha"
        type="password"
        autocomplete="new-password"
        [icon]="icons.key"
        [control]="form.controls.password"
      />
      <app-line-field
        name="confirmation"
        label="Confirme a senha"
        type="password"
        autocomplete="new-password"
        [icon]="icons.key"
        [control]="form.controls.confirmation"
      />
      <button type="submit" [disabled]="loading()">Cadastrar</button>
    </form>
  `,
  styleUrl: '../card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Register {
  private readonly accounts = inject(AccountGateway);
  private readonly alerts = inject(Alerts);
  private readonly router = inject(Router);

  protected readonly icons = { user: faUser, envelope: faEnvelope, key: faKey };
  protected readonly loading = signal(false);
  protected readonly form = inject(FormBuilder).nonNullable.group({
    login: '',
    email: '',
    password: '',
    confirmation: '',
  });

  protected async register(): Promise<void> {
    const registration = this.form.getRawValue();
    const problem = problemWith(registration);
    if (problem) {
      return this.alerts.error(problem);
    }
    this.loading.set(true);
    const created = await this.accounts.register(registration);
    this.loading.set(false);
    if (!created) {
      return this.alerts.error(`O usuário "${registration.login.trim()}" já existe.`);
    }
    await this.router.navigate(['/login']);
    return this.alerts.success('Usuário cadastrado com sucesso.');
  }
}
