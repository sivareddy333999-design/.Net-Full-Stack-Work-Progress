import { Appointment } from '../../models/appointment';
import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-appointment-summary',
  imports: [],
  templateUrl: './appointment-summary.html',
  styleUrl: './appointment-summary.css',
})
export class AppointmentSummary {
  @Input() appointments: Appointment[] = [];
  get confirmed() {
    return this.appointments.filter((a) => a.status === 'Confirmed').length;
  }
  get cancelled() {
    return this.appointments.filter((a) => a.status === 'Cancelled').length;
  }
}
