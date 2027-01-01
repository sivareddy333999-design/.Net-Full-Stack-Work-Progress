import { Component, inject } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ApplicationService } from '../services/application.service';
import { ExperiencePipe } from '../pipes/experience.pipe';
@Component({
  imports: [RouterLink, CurrencyPipe, DatePipe, ExperiencePipe],
  template: ` <a routerLink="/applications">← Back to Applications</a>
    @if (application; as item) {
      @let person = item.personalInformation;
      @let school = item.educationalInformation;
      @let work = item.professionalInformation;
      <h1 class="mt-4">{{ person.fullName }}</h1>
      <section class="card">
        <h2>Personal information</h2>
        <p>{{ person.email }} · {{ person.phone }}</p>
        <p>Born {{ person.dateOfBirth | date: 'longDate' }} · {{ person.gender }}</p>
        {{ person.address }}, {{ person.city }} {{ person.pinCode }}
      </section>
      <section class="card">
        <h2>Educational information</h2>
        <p>{{ school.qualification }} in {{ school.specialization }} · {{ school.percentage }}%</p>
        {{ school.collegeName }}, {{ school.graduationYear }}
      </section>
      <section class="card">
        <h2>Professional information</h2>
        <p>{{ work.jobRole }} · {{ work.preferredLocation }}</p>
        <p>
          Expected salary {{ work.expectedSalary | currency: 'INR' : 'symbol' : '1.0-2' : 'en-IN' }}
        </p>
        {{ work | experience }}
        @if (work.previousCompany) {
          at {{ work.previousCompany }} · Notice period {{ work.noticePeriod }}
        }
      </section>
      <section class="card">
        <h2>Technical skills</h2>
        <table class="table">
          <thead>
            <tr>
              <th>Skill</th>
              <th>Proficiency</th>
            </tr>
          </thead>
          <tbody>
            @for (skill of item.skills; track skill) {
              <tr>
                <td>{{ skill.skillName }}</td>
                <td>{{ skill.proficiency }}</td>
              </tr>
            }
          </tbody>
        </table>
      </section>
      <section class="card">
        <h2>Projects</h2>
        @for (project of item.projects; track project) {
          <h3>{{ project.title }}</h3>
          <p>{{ project.technologies }}</p>
          <p>{{ project.description }}</p>
          @if (project.githubUrl) {
            <a [href]="project.githubUrl" rel="noopener noreferrer" target="_blank">{{
              project.githubUrl
            }}</a>
          }
        } @empty {
          No projects provided.
        }
      </section>
    } @else {
      <h1 class="mt-4">Application not found</h1>
      <p>This application is unavailable in the current session.</p>
    }`,
})
export class Details {
  private params = toSignal(inject(ActivatedRoute).paramMap);
  private service = inject(ApplicationService);
  get application() {
    const id = this.params()?.get('id') ?? '';
    return /^[1-9]\d*$/.test(id) ? this.service.getApplicationById(Number(id)) : undefined;
  }
}
