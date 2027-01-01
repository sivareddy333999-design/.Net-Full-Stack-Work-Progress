import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../services/application.service';
import { roles } from '../models/application';
import { ExperiencePipe } from '../pipes/experience.pipe';
@Component({
  imports: [ReactiveFormsModule, CurrencyPipe, RouterLink, ExperiencePipe],
  template: ` <h1>Applications</h1>
    <div class="row g-3 mb-4">
      <label class="col-md-7"
        >Search by applicant name<input type="search" class="form-control" [formControl]="search"
      /></label>
      <label class="col-md-5"
        >Job role<select class="form-select" [formControl]="role">
          <option value="">All roles</option>
          @for (r of roles; track r) {
            <option>{{ r }}</option>
          }
        </select></label
      >
    </div>
    <div class="row g-3">
      @for (item of results; track item.id) {
        @let work = item.professionalInformation;
        <div class="col-lg-6">
          <article class="card h-100 my-0">
            <small>{{ item.educationalInformation.qualification }} · {{ work | experience }}</small>
            <h2 class="my-2">{{ item.personalInformation.fullName }}</h2>
            <p>{{ item.personalInformation.email }}</p>
            <p>
              {{ work.jobRole }} ·
              {{ work.expectedSalary | currency: 'INR' : 'symbol' : '1.0-2' : 'en-IN' }}
            </p>
            <div class="mb-4">
              @for (skill of item.skills; track skill) {
                <span class="badge text-bg-primary me-1">{{ skill.skillName }}</span>
              }
            </div>
            <div class="mt-auto">
              <a class="btn btn-primary me-2" [routerLink]="['/applications', item.id]"
                >View Details</a
              ><button class="btn btn-outline-danger" (click)="remove(item.id)">Delete</button>
            </div>
          </article>
        </div>
      } @empty {
        <div class="text-center card">
          <h2>No Applications Found</h2>
          <p>Try another search or submit an application in this tab.</p>
          <div><a class="btn btn-primary" routerLink="/apply">Apply Now</a></div>
        </div>
      }
    </div>`,
})
export class Applications {
  private service = inject(ApplicationService);
  roles = roles;
  search = new FormControl('', { nonNullable: true });
  role = new FormControl('', { nonNullable: true });
  get results() {
    const term = this.search.value.trim().toLowerCase();
    return this.service
      .getAllApplications()
      .filter(
        (item) =>
          item.personalInformation.fullName.toLowerCase().includes(term) &&
          (!this.role.value || item.professionalInformation.jobRole === this.role.value),
      );
  }
  remove(id: number) {
    if (window.confirm('Delete this application?')) this.service.deleteApplication(id);
  }
}
