export interface Credentials {
  readonly login: string;
  readonly password: string;
}

export interface Registration extends Credentials {
  readonly email: string;
  readonly confirmation: string;
}

/** The first thing wrong with a registration, or null when it can be sent. */
export function problemWith(registration: Registration): string | null {
  const { login, email, password, confirmation } = registration;
  if (![login, email, password, confirmation].every((value) => value.trim())) {
    return 'Todos os campos são obrigatórios.';
  }
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
    return 'Informe um e-mail válido.';
  }
  return password === confirmation ? null : 'As senhas não conferem.';
}
