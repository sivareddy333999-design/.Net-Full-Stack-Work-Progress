import { FormControl, FormGroup, Validators } from '@angular/forms';
import * as v from './application.validators';

describe('Application validators', () => {
  it('accepts letters and spaces only with at least one letter', () => {
    for (const name of ['Ajay2', '   ', 'Jo!'])
      expect(v.nameValidator(new FormControl(name))).toEqual({ name: true });
    expect(v.nameValidator(new FormControl('Mira Rao'))).toBeNull();
  });
  it('matches allowed domains exactly', () => {
    const rule = v.emailDomainValidator(['gmail.com', 'outlook.com', 'yahoo.com']);
    for (const domain of ['GMAIL.com', 'outlook.com', 'yahoo.com'])
      expect(rule(new FormControl('a@' + domain))).toBeNull();
    for (const domain of ['other.com', 'gmail.com.in', 'mygmail.com'])
      expect(rule(new FormControl('a@' + domain))).toBeTruthy();
  });
  it.each([
    ['upper', 'abcde1!'],
    ['lower', 'ABCDE1!'],
    ['digit', 'Abcde!'],
    ['special', 'Abcde1'],
    ['space', 'Ab cd1!'],
    ['short', 'Ab1!'],
  ])('reports missing rule %s', (key, value) => {
    expect(v.passwordStrengthValidator(new FormControl(value))).toEqual({ [key]: true });
  });
  it('rechecks both fields without clearing required errors', () => {
    const group = new FormGroup(
      { password: new FormControl('a'), confirmPassword: new FormControl('', Validators.required) },
      v.passwordMatchValidator,
    );
    expect(group.controls.confirmPassword.hasError('required')).toBe(true);
    group.controls.confirmPassword.setValue('b');
    expect(group.hasError('mismatch')).toBe(true);
    group.controls.password.setValue('b');
    expect(group.valid).toBe(true);
  });
  it('uses calendar birthdays and rejects malformed dates', () => {
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date(2026, 5, 15));
      const rule = v.minimumAgeValidator(18);
      expect(rule(new FormControl('2008-06-15'))).toBeNull();
      for (const date of ['2008-06-16', '2027-01-01', '2001-02-29', 'bad'])
        expect(rule(new FormControl(date))).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });
  it('requires a leading letter and restricts usernames', () => {
    for (const name of ['developer_01', 'john123'])
      expect(v.usernameValidator(new FormControl(name))).toBeNull();
    for (const name of ['123john', 'john doe', 'john-1'])
      expect(v.usernameValidator(new FormControl(name))).toBeTruthy();
  });
});
