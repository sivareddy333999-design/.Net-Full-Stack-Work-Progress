import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';
import { Apply } from './apply';
import { Applications } from './applications';
import { Details } from './details';
import { ApplicationService } from '../services/application.service';

describe('Application workflow', () => {
  let page: Apply;
  let service: ApplicationService;
  let router: RouterTestingHarness;
  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    router = await RouterTestingHarness.create();
    page = await router.navigateByUrl('/apply', Apply);
    service = TestBed.inject(ApplicationService);
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });
  function complete() {
    page.sample();
    page.form.controls.accountInformation.patchValue({
      password: 'Abc12!',
      confirmPassword: 'Abc12!',
      terms: true,
    });
  }
  it('keeps errors hidden until interaction and blocks invalid submissions', () => {
    const root = router.routeNativeElement!;
    expect(root.querySelector('.is-invalid')).toBeNull();
    expect(root.querySelector<HTMLButtonElement>('button[type=submit]')?.disabled).toBe(true);
    page.submit();
    router.detectChanges();
    expect(root.querySelector('#fullName.is-invalid')).toBeTruthy();
    expect(page.education.qualification.hasError('required')).toBe(true);
    expect(service.getAllApplications()).toHaveLength(0);
    expect(page.saved()).toBeNull();
  });
  it('validates contact fields and preserves leading zeros', () => {
    complete();
    expect(page.form.valid).toBe(true);
    const { email, phone, pinCode, fullName } = page.personal;
    email.setValue('bad');
    expect(email.hasError('email')).toBe(true);
    fullName.setValue('Jo');
    expect(fullName.invalid).toBe(true);
    for (const n of ['123456789', '12345678901', '123456789a']) {
      phone.setValue(n);
      expect(phone.invalid).toBe(true);
    }
    pinCode.setValue('1234a6');
    expect(pinCode.invalid).toBe(true);
    pinCode.setValue('012345');
    expect(pinCode.valid).toBe(true);
  });
  it('checks numeric limits', () => {
    const { graduationYear, percentage } = page.education;
    graduationYear.setValue(page.year + 1);
    expect(graduationYear.invalid).toBe(true);
    for (const n of [-1, 0, 100, 101]) {
      percentage.setValue(n);
      expect(percentage.valid).toBe(n === 0 || n === 100);
    }
    page.work.expectedSalary.setValue(14999);
    expect(page.work.expectedSalary.invalid).toBe(true);
    page.work.expectedSalary.setValue(15000);
    expect(page.work.expectedSalary.valid).toBe(true);
  });
  it('clears experience fields and restores validators on each switch', () => {
    complete();
    const { experienceType, previousCompany, noticePeriod, yearsOfExperience } = page.work;
    for (let i = 0; i < 2; i++) {
      experienceType.setValue('Fresher');
      expect(previousCompany.value).toBe('');
      expect(page.form.valid).toBe(true);
      experienceType.setValue('Experienced');
      for (const field of [previousCompany, noticePeriod, yearsOfExperience])
        expect(field.hasError('required')).toBe(true);
      for (const n of [0, -1]) {
        yearsOfExperience.setValue(n);
        expect(yearsOfExperience.invalid).toBe(true);
      }
    }
    experienceType.setValue('Fresher');
    page.submit();
    expect(service.getAllApplications()[0].professionalInformation).not.toHaveProperty(
      'previousCompany',
    );
  });
  it('enforces skill limits and uniqueness', () => {
    page.removeSkill(0);
    expect(page.skills.length).toBe(1);
    expect(page.skills.invalid).toBe(true);
    for (let i = 0; i < 12; i++) page.addSkill();
    expect(page.skills.length).toBe(10);
    page.skills.at(0).patchValue({ skillName: ' Angular ' });
    page.skills.at(1).patchValue({ skillName: 'angular' });
    expect(page.skills.hasError('duplicate')).toBe(true);
    page.removeSkill(1);
    expect(page.skills.errors).toBeNull();
  });
  it('checks optional projects and URL protocols', () => {
    page.addProject();
    const row = page.projects.at(0);
    row.patchValue({ description: 'too short', githubUrl: 'javascript:void(0)' });
    for (const field of Object.values(row.controls)) expect(field.invalid).toBe(true);
    row.controls.githubUrl.setValue('https://github.com/example/demo');
    expect(row.controls.githubUrl.valid).toBe(true);
    page.removeProject(0);
    expect(page.projects.length).toBe(0);
  });
  it('loads, patches and resets all groups', () => {
    page.sample();
    expect(page.account.terms.invalid).toBe(true);
    page.patch();
    expect(page.personal.city.value).toBe('Pune');
    expect(page.personal.fullName.value).toBe('Mira Rao');
    page.addSkill();
    page.reset();
    expect(page.skills.length).toBe(1);
    expect(page.projects.length).toBe(0);
    expect(page.work.previousCompany.valid).toBe(true);
    expect(page.form.pristine && page.form.untouched).toBe(true);
  });
  it('submits, filters, reads and deletes records across routes', async () => {
    complete();
    page.submit();
    router.detectChanges();
    expect(router.routeNativeElement?.textContent).toContain('submitted successfully');
    const first = service.getAllApplications()[0];
    expect(first.accountInformation).toEqual({ username: 'mira_rao', terms: true });
    expect(first.personalInformation.phone).toBe('0123456789');
    complete();
    page.personal.fullName.setValue('Alex Doe');
    page.work.jobRole.setValue('Software Tester');
    page.submit();
    const list = await router.navigateByUrl('/applications', Applications);
    expect(router.routeNativeElement?.querySelectorAll('article').length).toBe(2);
    list.search.setValue('MIR');
    expect(list.results).toEqual([first]);
    list.role.setValue('Software Tester');
    expect(list.results).toHaveLength(0);
    list.search.reset();
    const second = list.results[0];
    expect(second.id).not.toBe(first.id);
    const confirm = vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValue(true);
    list.remove(second.id);
    expect(list.results.length).toBe(1);
    list.remove(second.id);
    list.remove(first.id);
    expect(confirm).toHaveBeenCalledTimes(3);
    router.detectChanges();
    expect(router.routeNativeElement?.textContent).toContain('No Applications Found');
    page = await router.navigateByUrl('/apply', Apply);
    complete();
    page.submit();
    const id = service.getAllApplications()[0].id;
    expect(id).toBeGreaterThan(second.id);
    await router.navigateByUrl('/applications/' + id, Details);
    expect(router.routeNativeElement?.textContent).toContain('Task planner');
    expect(router.routeNativeElement?.textContent).toContain('₹60,000');
    for (const invalid of ['bad', '999']) {
      await router.navigateByUrl('/applications/' + invalid, Details);
      expect(router.routeNativeElement?.textContent).toContain('Application not found');
    }
  });
});
