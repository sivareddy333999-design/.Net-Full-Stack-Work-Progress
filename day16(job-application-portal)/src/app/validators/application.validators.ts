import { ValidatorFn } from '@angular/forms';
export const nameValidator: ValidatorFn = ({ value }) =>
  !value || (/^[\p{L} ]+$/u.test(value) && value.trim()) ? null : { name: true };
export function emailDomainValidator(domains: string[]): ValidatorFn {
  const allowed = domains.map((domain) => domain.toLowerCase());
  return ({ value }) => {
    if (!value) return null;
    const parts = value.toLowerCase().split('@');
    return parts.length === 2 && allowed.includes(parts[1]) ? null : { domain: true };
  };
}
export const usernameValidator: ValidatorFn = ({ value }) =>
  !value || /^[a-zA-Z]\w*$/.test(value) ? null : { username: true };
export const passwordStrengthValidator: ValidatorFn = ({ value }) => {
  if (!value) return null;
  const rules = {
    short: value.length < 6,
    upper: !/[A-Z]/.test(value),
    lower: !/[a-z]/.test(value),
    digit: !/\d/.test(value),
    special: !/[^a-zA-Z0-9\s]/.test(value),
    space: /\s/.test(value),
  };
  const missing = Object.entries(rules).filter(([, fails]) => fails);
  return missing.length ? Object.fromEntries(missing) : null;
};
export const passwordMatchValidator: ValidatorFn = (group) => {
  const confirm = group.get('confirmPassword')?.value;
  return confirm && confirm !== group.get('password')?.value ? { mismatch: true } : null;
};
export function minimumAgeValidator(years: number): ValidatorFn {
  return ({ value }) => {
    if (!value) return null;
    const date = new Date(value + 'T00:00:00Z');
    const today = new Date();
    if (
      !Number.isFinite(+date) ||
      date.toISOString().slice(0, 10) !== value ||
      date.getUTCFullYear() < 1
    )
      return { age: true };
    let age = today.getFullYear() - date.getUTCFullYear();
    const birthdayAhead =
      today.getMonth() < date.getUTCMonth() ||
      (today.getMonth() === date.getUTCMonth() && today.getDate() < date.getUTCDate());
    if (birthdayAhead) age--;
    return age >= years ? null : { age: true };
  };
}
export const uniqueSkills: ValidatorFn = (array) => {
  const names = array.value
    .map((skill: { skillName: string }) => skill.skillName.trim().toLowerCase())
    .filter(Boolean);
  return names.length === new Set(names).size ? null : { duplicate: true };
};
export const webUrl: ValidatorFn = ({ value }) => {
  if (!value) return null;
  try {
    if (/^https?:\/\/[^\s/]+/i.test(value) && !/\s/.test(value) && new URL(value).hostname)
      return null;
  } catch {
    return { url: true };
  }
  return { url: true };
};
