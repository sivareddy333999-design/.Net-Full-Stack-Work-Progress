import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { App } from './app';
import { routes } from './app.routes';
import { AppointmentForm } from './components/appointment-form/appointment-form';

describe('CarePlus', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });
  it('keeps navigation and footer on both pages and redirects unknown URLs', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    for (const path of ['/', '/appointments', '/unknown']) {
      await router.navigateByUrl(path);
      await fixture.whenStable();
      const root: HTMLElement = fixture.nativeElement;
      expect(root.querySelector('nav')).toBeTruthy();
      expect(root.querySelector('footer')).toBeTruthy();
      expect(
        root.querySelector(path === '/appointments' ? 'app-appointments' : 'app-home'),
      ).toBeTruthy();
    }
  });
  it('rejects empty, past and impossible dates', async () => {
    const fixture = TestBed.createComponent(AppointmentForm);
    await fixture.whenStable();
    const form = fixture.componentInstance;
    const emit = vi.spyOn(form.booked, 'emit');
    for (const value of ['', '2000-01-01', '2099-02-30', 'not-a-date']) {
      form.data.appointmentDate = value;
      expect(form.validDate).toBe(false);
      form.submit();
    }
    expect(emit).not.toHaveBeenCalled();
    form.data.appointmentDate = form.today;
    expect(form.validDate).toBe(true);
  });
  it('books through the template and preserves a cancelled card', async () => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    try {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      await TestBed.inject(Router).navigateByUrl('/appointments');
      await fixture.whenStable();
      const root: HTMLElement = fixture.nativeElement;
      const button = (selector: string) => root.querySelector<HTMLButtonElement>(selector)!;
      const fill = async (id: string, value: string) => {
        const el = root.querySelector<HTMLInputElement>('#' + id)!;
        el.value = value;
        el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input'));
        await fixture.whenStable();
      };
      expect(button('[type=submit]').disabled).toBe(true);
      await fill('patientName', 'Demo Patient');
      await fill('email', 'demo@example.com');
      await fill('phoneNumber', '0123456789');
      await fill('age', '35');
      button('[type=radio]').click();
      await fill('department', 'Cardiology');
      await fill('doctorName', 'Dr. Rahul Varma');
      await fill('appointmentDate', '2099-01-01');
      await fill('appointmentTime', '12:00');
      await fill('reason', 'Sample visit reason');
      button('[type=checkbox]').click();
      await fixture.whenStable();
      expect(button('[type=submit]').disabled).toBe(false);
      button('[type=submit]').click();
      await fixture.whenStable();
      expect(root.querySelector('article')?.textContent).toContain('Demo Patient');
      expect(button('[type=submit]').disabled).toBe(true);
      button('article button').click();
      await fixture.whenStable();
      expect(button('article button').disabled).toBe(true);
      button('article button').click();
      expect(confirm).toHaveBeenCalledTimes(1);
      expect(root.querySelector('.badge')?.textContent).toContain('Cancelled');
    } finally {
      vi.restoreAllMocks();
    }
  });
});
