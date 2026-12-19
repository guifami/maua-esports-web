import { Application, TEAMS, missingIn } from './application';

describe('Application', () => {
  const complete: Application = {
    name: 'Ana',
    email: 'ana@maua.br',
    phone: '11 99999-0000',
    course: 'Design',
    team: 'Valorant',
    reason: 'Gosto de jogar em equipe.',
  };

  it('accepts a complete one', () => {
    expect(missingIn(complete)).toBeNull();
  });

  it.each([
    ['name', 'O nome é obrigatório.'],
    ['email', 'O e-mail é obrigatório.'],
    ['phone', 'O celular é obrigatório.'],
    ['course', 'O curso é obrigatório.'],
    ['team', 'A equipe é obrigatória.'],
    ['reason', 'A descrição é obrigatória.'],
  ])('asks for the %s', (field, message) => {
    expect(missingIn({ ...complete, [field]: ' ' })).toBe(message);
  });

  it('offers the staff and every game', () => {
    expect(TEAMS).toHaveLength(11);
    expect(TEAMS[0]).toBe('Staff');
  });
});
