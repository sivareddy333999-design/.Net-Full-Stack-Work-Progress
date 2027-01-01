import '@angular/common/locales/global/en-IN';
import { Pipe, PipeTransform } from '@angular/core';
import { ApplicationData } from '../models/application';
@Pipe({ name: 'experience' })
export class ExperiencePipe implements PipeTransform {
  transform(work: ApplicationData['professionalInformation']) {
    const years = work.yearsOfExperience;
    return years ? years + (years === 1 ? ' year' : ' years') : 'Fresher';
  }
}

