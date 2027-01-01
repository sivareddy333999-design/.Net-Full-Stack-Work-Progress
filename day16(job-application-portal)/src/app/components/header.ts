import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: ` <nav class="navbar navbar-expand-md bg-white border-bottom py-3">
    <div class="container">
      <a routerLink="/home" class="navbar-brand fw-bold" (click)="open = false"
        ><span class="brand-icon" aria-hidden="true">↗</span> Job Portal</a
      >
      <button
        class="navbar-toggler"
        aria-label="Toggle navigation"
        aria-controls="links"
        [attr.aria-expanded]="open"
        (click)="open = !open"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div id="links" class="collapse navbar-collapse" [class.show]="open">
        <div class="navbar-nav ms-auto gap-md-4">
          @for (link of links; track link.path) {
            <a
              class="nav-link"
              [routerLink]="link.path"
              routerLinkActive="active"
              ariaCurrentWhenActive="page"
              (click)="open = false"
              >{{ link.title }}</a
            >
          }
        </div>
      </div>
    </div>
  </nav>`,
})
export class Header {
  open = false;
  links = [
    { path: '/home', title: 'Home' },
    { path: '/apply', title: 'Apply Now' },
    { path: '/applications', title: 'Applications' },
  ];
}
