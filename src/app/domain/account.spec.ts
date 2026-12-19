import { problemWith } from './account';

describe('problemWith', () => {
  const valid = { login: 'ana', email: 'ana@maua.br', password: 'abc', confirmation: 'abc' };

  it.each([
    [{}, null],
    [{ login: ' ' }, 'Todos os campos são obrigatórios.'],
    [{ email: 'ana' }, 'Informe um e-mail válido.'],
    [{ confirmation: 'abd' }, 'As senhas não conferem.'],
  ])('with %o answers %s', (change, problem) => {
    expect(problemWith({ ...valid, ...change })).toBe(problem);
  });
});
