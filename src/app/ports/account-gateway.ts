import { Credentials, Registration } from '../domain/account';

/** Where the accounts are kept. */
export abstract class AccountGateway {
  /** Whether there is an account with this login and password. */
  abstract accepts(credentials: Credentials): Promise<boolean>;

  /** Creates the account, or answers false when the login is already taken. */
  abstract register(registration: Registration): Promise<boolean>;
}
