import { Component, ViewChild, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Appointment, AppointmentDetails } from '../../models/appointment';
import { AppointmentForm } from '../../components/appointment-form/appointment-form';
import { AppointmentList } from '../../components/appointment-list/appointment-list';
import { AppointmentSummary } from '../../components/appointment-summary/appointment-summary';

// Keep history across route changes for the lifetime of this tab.
let history: Appointment[] = [];
let nextId = 1001;
@Component({
  selector: 'app-appointments',
  imports: [AppointmentForm, AppointmentList, AppointmentSummary],
  templateUrl: './appointments.html',
  styleUrl: './appointments.css',
})
export class Appointments {
  @ViewChild(AppointmentForm) form!: AppointmentForm;
  department = inject(ActivatedRoute).snapshot.queryParamMap.get('department') ?? '';
  appointments = history;
  message = '';
  add(details: AppointmentDetails) {
    const item: Appointment = { ...details, id: nextId++, status: 'Confirmed' };
    this.update(
      [item, ...this.appointments],
      'Appointment CP-' + item.id + ' confirmed for ' + item.patientName + '.',
    );
  }
  cancel(id: number) {
    if (!this.appointments.some((a) => a.id === id && a.status === 'Confirmed')) return;
    if (!window.confirm('Cancel appointment CP-' + id + '?')) return;
    this.update(
      this.appointments.map((a) => (a.id === id ? { ...a, status: 'Cancelled' } : a)),
      'Appointment CP-' + id + ' cancelled.',
    );
  }
  private update(items: Appointment[], message: string) {
    this.appointments = items;
    history = items;
    this.message = message;
    window.scrollTo({ top: 0 });
  }
}
