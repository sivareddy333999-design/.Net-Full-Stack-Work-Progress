import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AppointmentDetails } from '../../models/appointment';
import { departments } from '../../data/hospital-data';

function emptyForm() {
  return {
    patientName: '',
    email: '',
    phoneNumber: '',
    age: null as number | null,
    gender: '',
    department: '',
    doctorName: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
    terms: false,
  };
}
@Component({
  selector: 'app-appointment-form',
  imports: [FormsModule],
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.css',
})
export class AppointmentForm {
  @Input() initialDepartment = '';
  @Output() booked = new EventEmitter<AppointmentDetails>();
  @ViewChild(NgForm) form!: NgForm;
  @ViewChild('nameInput') nameInput!: ElementRef<HTMLInputElement>;
  departments = departments;
  data = emptyForm();

  ngOnInit() {
    if (departments.some((d) => d.name === this.initialDepartment))
      this.data.department = this.initialDepartment;
  }
  get doctors() {
    return departments.find((d) => d.name === this.data.department)?.doctors ?? [];
  }

  get today() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${month}-${day}`;
  }
  get validDate() {
    const value = this.data.appointmentDate;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < this.today) return false;
    // Round trip the calendar date to reject impossible dates such as February 30.
    const date = new Date(value + 'T00:00:00Z');
    return !isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }
  submit() {
    const { terms, age, ...details } = this.data;
    if (
      !this.form.valid ||
      !this.validDate ||
      !terms ||
      !age ||
      !Number.isInteger(age) ||
      !this.doctors.includes(details.doctorName) ||
      details.patientName.trim().length < 3 ||
      details.reason.trim().length < 10
    )
      return;
    this.booked.emit({
      ...details,
      age,
      patientName: details.patientName.trim(),
      reason: details.reason.trim(),
    });
    this.resetAppointmentForm();
  }
  resetAppointmentForm() {
    this.data = emptyForm();
    this.form.resetForm(this.data);
  }
  focusPatientName() {
    this.nameInput.nativeElement.focus();
  }
}
