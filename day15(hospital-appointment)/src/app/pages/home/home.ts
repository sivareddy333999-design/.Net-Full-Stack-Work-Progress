import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { departments, hospitalName } from '../../data/hospital-data';
@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private router = inject(Router);
  name = hospitalName;
  departments = departments;
  team = 'images/doctor-team.png';
  building = 'images/hospital-building.png';
  steps = [
    'Enter your patient details',
    'Choose a department and doctor',
    'Select a date and time, then submit',
  ];
  book(department = '') {
    this.router.navigate(['/appointments'], { queryParams: department ? { department } : {} });
  }
}
