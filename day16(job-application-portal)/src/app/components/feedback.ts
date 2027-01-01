import { Component, Directive, inject, Input } from '@angular/core';
import { AbstractControl, NgControl } from '@angular/forms';
function mismatch(control: AbstractControl) {
  return control.parent?.get('confirmPassword') === control && control.parent.hasError('mismatch');
}
@Directive({
  selector: '[formControlName]',
  host: {
    '[class.is-valid]': 'active && field.valid && !different',
    '[class.is-invalid]': 'active && (field.invalid || different)',
  },
})
export class ValidationClasses {
  field = inject(NgControl);
  get active() {
    return this.field.touched || this.field.dirty;
  }
  get different() {
    return this.field.control && mismatch(this.field.control);
  }
}
@Component({
  selector: 'app-feedback',
  template: `@if (field.touched || field.dirty) {
    @for (message of messages; track message) {
      <small class="invalid-feedback d-block">{{ message }}</small>
    }
  }`,
})
export class Feedback {
  @Input({ required: true }) field!: AbstractControl;
  @Input() label = '';
  get messages() {
    const e = this.field.errors ?? {};
    const messages: Record<string, string> = {
      required: this.label + ' is required.',
      name: 'Name must contain only alphabetic characters and spaces.',
      email: 'Enter a valid email address.',
      domain: 'Please enter an email with an allowed domain.',
      age: 'Applicant must be at least 18 years old.',
      username: 'Start with a letter and use only letters, numbers and underscores.',
      minlength: 'Enter at least ' + e['minlength']?.requiredLength + ' characters.',
      min: 'Minimum value is ' + e['min']?.min + '.',
      max: 'Maximum value is ' + e['max']?.max + '.',
      pattern:
        this.label === 'Phone number'
          ? 'Enter exactly 10 digits.'
          : this.label === 'PIN code'
            ? 'Enter exactly 6 digits.'
            : this.label === 'Graduation year'
              ? 'Enter a whole year.'
              : 'Enter more than spaces.',
      positive: 'Enter more than zero years.',
      url: 'Enter a valid http or https URL.',
      upper: 'Include an uppercase letter.',
      lower: 'Include a lowercase letter.',
      digit: 'Include a number.',
      special: 'Include a special character.',
      space: 'Remove all whitespace.',
      duplicate: 'Each skill name must be unique.',
    };
    if (mismatch(this.field)) return ['Password and Confirm Password do not match.'];
    return Object.keys(e)
      .map((key) => messages[key])
      .filter(Boolean);
  }
}
