import { Injectable, computed, inject, signal } from '@angular/core';
import { Credentials } from '../domain/account';
import { AccountGateway } from '../ports/account-gateway';

const KEY = 'maua-esports.session';

/** Who is signed in and whether they already applied. Lasts until the tab is closed. */
@Injectable({ providedIn: 'root' })
export class Session {
  private readonly accounts = inject(AccountGateway);
  private readonly state = signal<{ login: string; applied: boolean } | null>(
    JSON.parse(sessionStorage.getItem(KEY) ?? 'null'),
  );

  readonly login = computed(() => this.state()?.login);
  readonly applied = computed(() => !!this.state()?.applied);

  async signIn(credentials: Credentials): Promise<boolean> {
    const accepted = await this.accounts.accepts(credentials);
    if (accepted) {
      this.save({ login: credentials.login.trim(), applied: false });
    }
    return accepted;
  }

  apply(): void {
    this.save({ login: this.login()!, applied: true });
  }

  signOut(): void {
    this.state.set(null);
    sessionStorage.removeItem(KEY);
  }

  private save(state: { login: string; applied: boolean }): void {
    this.state.set(state);
    sessionStorage.setItem(KEY, JSON.stringify(state));
  }
}
