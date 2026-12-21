export interface AppointmentDetails {
  patientName: string;
  email: string;
  phoneNumber: string;
  age: number;
  gender: string;
  department: string;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
}
export interface Appointment extends AppointmentDetails {
  id: number;
  status: 'Confirmed' | 'Cancelled';
}
