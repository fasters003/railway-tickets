import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'duration'
})
export class DurationPipe implements PipeTransform {
  transform(totalMinutes: number): string {
    if (!totalMinutes || totalMinutes <= 0) {
      return '0 мин.';
    }
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours} ч. ${minutes} мин.`;
  }
}
