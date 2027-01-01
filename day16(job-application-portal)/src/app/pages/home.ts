import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { roles } from '../models/application';
@Component({
  imports: [RouterLink],
  template: ` <section class="hero row align-items-center mx-0">
      <div class="col-md-7">
        <p class="eyebrow">JOB APPLICATION PORTAL</p>
        <h1>Find your next <span class="d-block">role in tech.</span></h1>
        <p class="lead my-4">
          Choose a role, showcase your skills and projects, and review your applications in one
          place.
        </p>
        <a class="btn btn-light btn-lg" routerLink="/apply"
          >Apply Now <span aria-hidden="true">↗</span></a
        >
      </div>
      <div class="col-md-5 d-none d-md-block">
        <svg viewBox="0 0 360 330" aria-hidden="true">
          <circle cx="180" cy="165" r="151" fill="#214881" />
          <g transform="rotate(10 180 165)">
            <rect x="97" y="42" width="189" height="248" rx="16" fill="#fff" />
            <circle cx="147" cy="94" r="28" fill="#bad7ff" />
            <circle cx="147" cy="87" r="9" fill="#2461d8" />
            <path d="M130 110q17-30 34 0" fill="#2461d8" />
            <path
              d="M195 87h59M195 103h39M126 150h129M126 172h107M126 194h129M126 216h96"
              stroke="#bad7ff"
              stroke-width="9"
              stroke-linecap="round"
            />
          </g>
          <path d="M75 221v-24h52v24" fill="none" stroke="#8ec4ff" stroke-width="11" />
          <rect x="27" y="212" width="149" height="92" fill="#2867ee" rx="14" />
          <path d="M28 244q73 33 147 0" stroke="#8ec4ff" fill="none" stroke-width="4" />
          <rect x="91" y="247" width="19" height="20" rx="4" fill="white" />
          <circle cx="281" cy="88" r="38" fill="#66ead4" />
          <path d="m263 87 13 13 23-25" stroke="#112c51" stroke-width="8" fill="none" />
        </svg>
      </div>
    </section>
    <h2 class="mt-5">Explore job roles</h2>
    <div class="row g-3">
      @for (role of roles; track role) {
        <div class="col-md-6 col-lg-4">
          <div class="card my-0 flex-row align-items-center gap-3 fw-semibold">
            <span class="role-icon" aria-hidden="true">{{ icons[$index] }}</span
            >{{ role }}
          </div>
        </div>
      }
    </div>`,
})
export class Home {
  roles = roles;
  icons = ['</>', '{ }', '◇', '✓', '▥', '✧'];
}
