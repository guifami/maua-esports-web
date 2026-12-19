import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faEnvelope,
  faGraduationCap,
  faHeadset,
  faLock,
  faPhone,
  faTriangleExclamation,
  faTrophy,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
import { COURSES, TEAMS, missingIn } from '../../domain/application';
import { Session } from '../../state/session';
import { Alerts } from '../../ui/alerts';
import { LineField } from '../../ui/line-field';

/** Application to join a team. Only for who is signed in, and only once. */
@Component({
  selector: 'app-subscription',
  imports: [FaIconComponent, LineField, ReactiveFormsModule, RouterLink],
  templateUrl: './subscription.html',
  styleUrl: './subscription.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Subscription {
  private readonly alerts = inject(Alerts);
  private readonly router = inject(Router);
  protected readonly session = inject(Session);

  protected readonly courses = COURSES;
  protected readonly teams = TEAMS;
  protected readonly icons = {
    course: faGraduationCap,
    email: faEnvelope,
    lock: faLock,
    phone: faPhone,
    reason: faHeadset,
    sent: faTriangleExclamation,
    team: faTrophy,
    user: faUser,
  };
  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: '',
    email: '',
    phone: '',
    course: '',
    team: '',
    reason: '',
  });

  protected async apply(): Promise<void> {
    const missing = missingIn(this.form.getRawValue());
    if (missing) {
      return this.alerts.error(missing);
    }
    this.session.apply();
    await this.router.navigate(['/home']);
    return this.alerts.success(
      'Solicitação enviada com sucesso! Aguarde enquanto verificamos seus registros.',
    );
  }
}
