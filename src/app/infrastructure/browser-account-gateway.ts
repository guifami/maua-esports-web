import { Injectable } from '@angular/core';
import { Credentials, Registration } from '../domain/account';
import { AccountGateway } from '../ports/account-gateway';

interface SavedAccount {
  readonly email: string;
  readonly salt: string;
  readonly hash: string;
}

const KEY = 'maua-esports.accounts';

/** Keeps the accounts in the browser: the site needs no server, and no password leaves the device. */
@Injectable()
export class BrowserAccountGateway extends AccountGateway {
  override async accepts({ login, password }: Credentials): Promise<boolean> {
    const account = this.accounts()[login.trim()];
    return !!account && account.hash === (await digest(password, account.salt));
  }

  override async register({ login, email, password }: Registration): Promise<boolean> {
    const accounts = this.accounts();
    const name = login.trim();
    if (accounts[name]) {
      return false;
    }
    const salt = crypto.randomUUID();
    const account = { email: email.trim(), salt, hash: await digest(password, salt) };
    localStorage.setItem(KEY, JSON.stringify({ ...accounts, [name]: account }));
    return true;
  }

  private accounts(): Record<string, SavedAccount | undefined> {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}');
  }
}

/** The password itself is never saved, only what PBKDF2 makes of it. */
async function digest(password: string, salt: string): Promise<string> {
  const text = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', text.encode(password), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: text.encode(salt), iterations: 100_000 },
    key,
    256,
  );
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}
