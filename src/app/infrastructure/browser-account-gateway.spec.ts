import { TestBed } from '@angular/core/testing';
import { BrowserAccountGateway } from './browser-account-gateway';

describe('BrowserAccountGateway', () => {
  const ana = { login: 'ana', email: 'ana@maua.br', password: 'segredo', confirmation: 'segredo' };
  let accounts: BrowserAccountGateway;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [BrowserAccountGateway] });
    accounts = TestBed.inject(BrowserAccountGateway);
  });

  it('accepts only the right password of an existing account', async () => {
    expect(await accounts.register(ana)).toBe(true);
    expect(await accounts.accepts({ login: ' ana ', password: 'segredo' })).toBe(true);
    expect(await accounts.accepts({ login: 'ana', password: 'errada' })).toBe(false);
    expect(await accounts.accepts({ login: 'bia', password: 'segredo' })).toBe(false);
  });

  it('refuses a login that is already taken', async () => {
    await accounts.register(ana);
    expect(await accounts.register({ ...ana, password: 'outra' })).toBe(false);
  });

  it('never writes the password down', async () => {
    await accounts.register(ana);
    expect(JSON.stringify({ ...localStorage })).not.toContain('segredo');
  });
});
