import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { App } from './app';
import { appConfig } from './app.config';
import { GAMES } from './domain/games';
import { AccountGateway } from './ports/account-gateway';
import { FakeIntersectionObserver } from './testing/browser';

describe('App', () => {
  const accounts = { accepts: vi.fn(), register: vi.fn() };
  let fixture: ComponentFixture<App>;
  let page: HTMLElement;

  const open = async (address: string) => {
    fixture = TestBed.createComponent(App);
    page = fixture.nativeElement;
    await TestBed.inject(Router).navigateByUrl(address);
    await fixture.whenStable();
  };
  const address = () => TestBed.inject(Router).url;
  const text = () => page.textContent!.replace(/\s+/g, ' ');
  const click = async (selector: string) => {
    page.querySelector<HTMLElement>(selector)!.click();
    await fixture.whenStable();
  };
  const fill = (values: Record<string, string>) =>
    Object.entries(values).forEach(([name, value]) => {
      const field = page.querySelector<HTMLInputElement>(`#${name}, [formControlName=${name}]`)!;
      field.value = value;
      field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input'));
    });
  const expectAlert = (message: string) =>
    vi.waitFor(() => expect(Swal.getHtmlContainer()?.textContent ?? '').toContain(message));
  const signedIn = (applied = false) =>
    sessionStorage.setItem('maua-esports.session', JSON.stringify({ login: 'ana', applied }));

  beforeEach(() => {
    sessionStorage.clear();
    FakeIntersectionObserver.all.clear();
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
    vi.stubGlobal('scrollTo', vi.fn());
    vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: vi.fn() }));
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    accounts.accepts.mockReset().mockResolvedValue(true);
    accounts.register.mockReset().mockResolvedValue(true);
    TestBed.configureTestingModule({
      providers: [...appConfig.providers, { provide: AccountGateway, useValue: accounts }],
    });
  });

  afterEach(() => {
    Swal.close();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('opens the home page from an unknown address', async () => {
    await open('/nowhere');
    expect(address()).toBe('/home');
    expect(text()).toContain('e venha fazer parte do nosso time');
  });

  it('reveals the highlights only when they appear on the screen', async () => {
    await open('/home');
    FakeIntersectionObserver.show(false);
    expect(page.querySelector('.revealed')).toBeNull();
    FakeIntersectionObserver.show(true);
    expect(page.querySelectorAll('.revealed')).toHaveLength(3);
  });

  it('tells about the team and its partners', async () => {
    await open('/about');
    expect(text()).toContain('Praça Mauá, 1');
    expect(page.querySelectorAll('.partners li')).toHaveLength(5);
  });

  it('shows the statistics of every game', async () => {
    await open('/games');
    expect(page.querySelectorAll('canvas')).toHaveLength(4);
    expect(page.querySelectorAll('app-games nav a')).toHaveLength(GAMES.length);
  });

  it.each(GAMES)('shows the page of $title', async ({ slug, title, players }) => {
    await open(`/games/${slug}`);
    expect(page.querySelector('article h1')!.textContent).toBe(title);
    expect(page.querySelectorAll('.team li')).toHaveLength(players.length);
  });

  it('explains when the game does not exist', async () => {
    await open('/games/tetris');
    expect(text()).toContain('Não encontramos esse jogo.');
  });

  it('opens and closes the menu and changes it while scrolling', async () => {
    await open('/home');
    await click('.toggle');
    expect(page.querySelector('app-nav nav')!.classList).toContain('open');
    await click('app-nav nav');
    expect(page.querySelector('app-nav nav')!.classList).not.toContain('open');

    document.documentElement.scrollTop = 10;
    document.dispatchEvent(new Event('scroll'));
    await fixture.whenStable();
    expect(page.querySelector('app-nav')!.classList).toContain('scrolled');
    document.documentElement.scrollTop = 0;
  });

  it('signs in and out', async () => {
    await open('/login');
    fill({ login: ' ana ', password: 'segredo' });
    await click('button[type=submit]');
    await vi.waitFor(() => expect(address()).toBe('/home'));
    expect(page.querySelector('.sign-out')!.textContent).toContain('ana');

    await click('.sign-out');
    expect(page.querySelector('.sign-out')).toBeNull();
    expect(sessionStorage).toHaveLength(0);
  });

  it('refuses a wrong password', async () => {
    accounts.accepts.mockResolvedValue(false);
    await open('/login');
    await click('button[type=submit]');
    await expectAlert('Usuário ou senha inválidos.');
    expect(address()).toBe('/login');
  });

  describe('registration', () => {
    const ana = { login: 'ana', email: 'ana@maua.br', password: 'abc', confirmation: 'abc' };

    it('creates the account and goes to the login', async () => {
      await open('/register');
      fill(ana);
      await click('button[type=submit]');
      await expectAlert('Usuário cadastrado com sucesso.');
      expect(accounts.register).toHaveBeenCalledWith(ana);
      expect(address()).toBe('/login');
    });

    it('points out what is wrong before sending', async () => {
      await open('/register');
      fill({ ...ana, confirmation: 'abd' });
      await click('button[type=submit]');
      await expectAlert('As senhas não conferem.');
      expect(accounts.register).not.toHaveBeenCalled();
    });

    it('tells when the login is taken', async () => {
      accounts.register.mockResolvedValue(false);
      await open('/register');
      fill(ana);
      await click('button[type=submit]');
      await expectAlert('O usuário "ana" já existe.');
    });
  });

  describe('application', () => {
    it('needs an account', async () => {
      await open('/subscription');
      expect(text()).toContain('Você precisa de um cadastro para se inscrever.');
    });

    it('is sent only when complete', async () => {
      signedIn();
      await open('/subscription');
      fill({ name: 'Ana', email: 'ana@maua.br', phone: '11 99999-0000', course: 'Design' });
      await click('button[type=submit]');
      await expectAlert('A equipe é obrigatória.');

      fill({ team: 'Valorant', reason: 'Gosto de jogar em equipe.' });
      await click('button[type=submit]');
      await expectAlert('Solicitação enviada com sucesso!');
      expect(address()).toBe('/home');
      expect(sessionStorage.getItem('maua-esports.session')).toContain('"applied":true');
    });

    it('is sent only once', async () => {
      signedIn(true);
      await open('/subscription');
      expect(text()).toContain('Você já se inscreveu');
      expect(page.querySelector('form')).toBeNull();
    });
  });
});
