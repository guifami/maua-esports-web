import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FaIconComponent, IconDefinition } from '@fortawesome/angular-fontawesome';

/** Text field with a line below and a label that moves up when there is something written. */
@Component({
  selector: 'app-line-field',
  imports: [FaIconComponent, ReactiveFormsModule],
  template: `
    <input
      placeholder=" "
      [id]="name()"
      [type]="type()"
      [autocomplete]="autocomplete()"
      [formControl]="control()"
    />
    <label [for]="name()"><fa-icon [icon]="icon()" /> {{ label() }}</label>
  `,
  styleUrl: './line-field.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LineField {
  readonly name = input.required<string>();
  readonly label = input.required<string>();
  readonly icon = input.required<IconDefinition>();
  readonly control = input.required<FormControl<string>>();
  readonly type = input('text');
  readonly autocomplete = input('off');
}
