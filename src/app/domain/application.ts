import { GAMES } from './games';

/** A request to join one of the teams. */
export interface Application {
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly course: string;
  readonly team: string;
  readonly reason: string;
}

export const COURSES = [
  'Engenharia',
  'Administração',
  'Design',
  'Ciência da Computação',
  'Sistemas de Informação',
];

export const TEAMS = ['Staff', ...GAMES.map((game) => game.title)];

const REQUIRED: readonly [keyof Application, string][] = [
  ['name', 'O nome é obrigatório.'],
  ['email', 'O e-mail é obrigatório.'],
  ['phone', 'O celular é obrigatório.'],
  ['course', 'O curso é obrigatório.'],
  ['team', 'A equipe é obrigatória.'],
  ['reason', 'A descrição é obrigatória.'],
];

/** The first thing missing in an application, or null when it can be sent. */
export function missingIn(application: Application): string | null {
  return REQUIRED.find(([field]) => !application[field].trim())?.[1] ?? null;
}
