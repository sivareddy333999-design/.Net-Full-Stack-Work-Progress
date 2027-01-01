import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators as V,
  ValidatorFn,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { roles } from '../models/application';
import { ApplicationService } from '../services/application.service';
import {
  nameValidator,
  emailDomainValidator,
  minimumAgeValidator,
  passwordMatchValidator,
  passwordStrengthValidator,
  usernameValidator,
  uniqueSkills,
  webUrl,
} from '../validators/application.validators';
import { Feedback, ValidationClasses } from '../components/feedback';

const nonBlank = V.pattern(/\S/);
const required = [V.required, nonBlank];
const positive: ValidatorFn = (c) => (c.value == null || c.value > 0 ? null : { positive: true });
@Component({
  imports: [ReactiveFormsModule, RouterLink, Feedback, ValidationClasses],
  templateUrl: './apply.html',
})
export class Apply {
  private fb = inject(FormBuilder).nonNullable;
  private service = inject(ApplicationService);
  readonly roles = roles;
  readonly qualifications = ['B.Tech', 'B.E', 'B.Sc', 'BCA', 'MCA', 'M.Tech', 'MBA'];
  readonly levels = ['Beginner', 'Intermediate', 'Advanced'];
  readonly genders = ['Female', 'Male', 'Non-binary', 'Prefer not to say'];
  readonly types = ['Fresher', 'Experienced'];
  readonly year = new Date().getFullYear();
  readonly saved = signal<number | null>(null);
  private number(...validators: ValidatorFn[]) {
    return new FormControl<number | null>(null, validators);
  }
  private skill() {
    return this.fb.group({ skillName: ['', required], proficiency: ['', V.required] });
  }
  private project() {
    return this.fb.group({
      title: ['', required],
      technologies: ['', required],
      description: ['', [...required, V.minLength(20)]],
      githubUrl: ['', webUrl],
    });
  }
  readonly skills = this.fb.array([this.skill()], uniqueSkills);
  readonly projects = this.fb.array<ReturnType<typeof this.project>>([]);
  readonly form = this.fb.group({
    personalInformation: this.fb.group({
      fullName: ['', [V.required, V.minLength(3), nameValidator]],
      email: [
        '',
        [V.required, V.email, emailDomainValidator(['gmail.com', 'outlook.com', 'yahoo.com'])],
      ],
      phone: ['', [V.required, V.maxLength(10), V.pattern(/^\d{10}$/)]],
      dateOfBirth: ['', [V.required, minimumAgeValidator(18)]],
      gender: ['', V.required],
      address: ['', [...required, V.minLength(10)]],
      city: ['', required],
      pinCode: ['', [V.required, V.maxLength(6), V.pattern(/^\d{6}$/)]],
    }),
    educationalInformation: this.fb.group({
      qualification: ['', V.required],
      specialization: ['', required],
      collegeName: ['', required],
      graduationYear: this.number(V.required, V.min(1), V.max(this.year), V.pattern(/^\d+$/)),
      percentage: this.number(V.required, V.min(0), V.max(100)),
    }),
    professionalInformation: this.fb.group({
      jobRole: ['', V.required],
      experienceType: ['', V.required],
      yearsOfExperience: this.number(),
      previousCompany: '',
      expectedSalary: this.number(V.required, V.min(15000)),
      preferredLocation: ['', required],
      noticePeriod: '',
    }),
    skills: this.skills,
    projects: this.projects,
    accountInformation: this.fb.group(
      {
        username: ['', [V.required, V.minLength(5), usernameValidator]],
        password: ['', [V.required, V.minLength(6), passwordStrengthValidator]],
        confirmPassword: ['', V.required],
        terms: [false, V.requiredTrue],
      },
      { validators: passwordMatchValidator },
    ),
  });
  personal = this.form.controls.personalInformation.controls;
  education = this.form.controls.educationalInformation.controls;
  work = this.form.controls.professionalInformation.controls;
  account = this.form.controls.accountInformation.controls;
  constructor() {
    this.work.experienceType.valueChanges.pipe(takeUntilDestroyed()).subscribe((type) => {
      for (const field of [
        this.work.yearsOfExperience,
        this.work.previousCompany,
        this.work.noticePeriod,
      ]) {
        if (type === 'Experienced')
          field.setValidators(
            field === this.work.yearsOfExperience ? [V.required, positive] : required,
          );
        else {
          field.clearValidators();
          field.reset(undefined, { emitEvent: false });
        }
        field.updateValueAndValidity({ emitEvent: false });
      }
    });
    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => this.saved.set(null));
  }
  get completed() {
    return Object.values(this.form.controls).filter((group) => group.valid).length;
  }
  addSkill() {
    if (this.skills.length < 10) {
      this.skills.push(this.skill());
      this.skills.markAsDirty();
    }
  }
  removeSkill(i: number) {
    if (this.skills.length > 1) {
      this.skills.removeAt(i);
      this.skills.markAsDirty();
    }
  }
  addProject() {
    this.projects.push(this.project());
    this.projects.markAsDirty();
  }
  removeProject(i: number) {
    this.projects.removeAt(i);
    this.projects.markAsDirty();
  }
  reset() {
    this.projects.clear();
    this.skills.clear();
    this.skills.push(this.skill());
    this.form.reset();
  }
  patch() {
    this.form.controls.personalInformation.patchValue({
      city: 'Pune',
      address: '45 Park Road, Pune',
      pinCode: '411001',
    });
  }
  sample() {
    this.reset();
    this.projects.push(this.project());
    this.form.setValue({
      personalInformation: {
        fullName: 'Mira Rao',
        email: 'mira.rao@gmail.com',
        phone: '0123456789',
        dateOfBirth: '1999-04-15',
        gender: 'Female',
        address: '12 Lake Road, Bengaluru',
        city: 'Bengaluru',
        pinCode: '560001',
      },
      educationalInformation: {
        qualification: 'B.Tech',
        specialization: 'Computer Science',
        collegeName: 'City College',
        graduationYear: 2021,
        percentage: 85,
      },
      professionalInformation: {
        jobRole: this.roles[0],
        experienceType: 'Experienced',
        yearsOfExperience: 3,
        previousCompany: 'Example Studio',
        expectedSalary: 60000,
        preferredLocation: 'Pune',
        noticePeriod: '30 days',
      },
      skills: [{ skillName: 'Angular', proficiency: 'Advanced' }],
      projects: [
        {
          title: 'Task planner',
          technologies: 'Angular, TypeScript',
          description: 'A weekly planner for small teams.',
          githubUrl: '',
        },
      ],
      accountInformation: { username: 'mira_rao', password: '', confirmPassword: '', terms: false },
    });
  }
  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const {
      personalInformation,
      educationalInformation,
      professionalInformation,
      accountInformation,
      skills,
      projects,
    } = this.form.getRawValue();
    const { yearsOfExperience, previousCompany, noticePeriod, ...base } = professionalInformation;
    const id = this.service.addApplication({
      personalInformation,
      educationalInformation: {
        ...educationalInformation,
        percentage: educationalInformation.percentage!,
        graduationYear: educationalInformation.graduationYear!,
      },
      professionalInformation: {
        ...base,
        expectedSalary: base.expectedSalary!,
        ...(base.experienceType === 'Experienced'
          ? { yearsOfExperience: yearsOfExperience!, previousCompany, noticePeriod }
          : {}),
      },
      accountInformation: {
        username: accountInformation.username,
        terms: accountInformation.terms,
      },
      skills,
      projects,
    });
    this.reset();
    this.saved.set(id);
    window.scrollTo(0, 0);
  }
}
