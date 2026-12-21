import { Appointment } from '../../models/appointment';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { departments } from '../../data/hospital-data';
import { AppointmentCard } from '../appointment-card/appointment-card';
@Component({
  selector: 'app-appointment-list',
  imports: [FormsModule, AppointmentCard],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css',
})
export class AppointmentList {
  @Input() appointments: Appointment[] = [];
  @Output() cancel = new EventEmitter<number>();
  departments = departments;
  search = '';
  department = '';
  get matches() {
    const query = this.search.trim().toLowerCase();
    return this.appointments.filter(
      (a) =>
        a.patientName.toLowerCase().includes(query) &&
        (!this.department || a.department === this.department),
    );
  }
  clearFilters() {
    this.search = '';
    this.department = '';
  }
}
