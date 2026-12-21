import { Appointment } from '../../models/appointment';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgClass, DatePipe } from '@angular/common';
@Component({
  selector: 'app-appointment-card',
  imports: [NgClass, DatePipe],
  templateUrl: './appointment-card.html',
  styleUrl: './appointment-card.css',
})
export class AppointmentCard {
  @Input({ required: true }) appointment!: Appointment;
  @Output() cancel = new EventEmitter<number>();
  get cancelled() {
    return this.appointment.status === 'Cancelled';
  }
}
