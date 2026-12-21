
import { Pipe, PipeTransform } from '@angular/core';
import { DatePipe } from '@angular/common';

@Pipe({
  name: 'shortDescription',
  standalone: true
})
export class ShortDescriptionPipe implements PipeTransform {

  transform(
    description: string | null | undefined,
    limit: number = 100
  ): string {

    if (!description) {
      return 'Description not available';
    }

    const plainText = description.replace(/<[^>]*>/g, '').trim();

    if (plainText.length <= limit) {
      return plainText;
    }

    return plainText.substring(0, limit).trimEnd() + '...';

  }

}
