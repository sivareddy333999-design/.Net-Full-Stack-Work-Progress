import { Injectable, signal } from '@angular/core';
import { Application, ApplicationData } from '../models/application';
@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private nextId = 1;
  private readonly records = signal<readonly Application[]>([]);
  addApplication(data: ApplicationData) {
    const { username, terms } = data.accountInformation;
    const application = { ...data, accountInformation: { username, terms }, id: this.nextId++ };
    this.records.update((items) => [application, ...items]);
    return application.id;
  }
  getAllApplications() {
    return this.records();
  }
  getApplicationById(id: number) {
    return this.records().find((item) => item.id === id);
  }
  deleteApplication(id: number) {
    this.records.update((items) => items.filter((item) => item.id !== id));
  }
}
