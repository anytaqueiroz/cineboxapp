import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'truncate' })
export class TruncatePipe implements PipeTransform {
  transform(value: string, limite: number = 20): string {
    if (!value) return '';
    return value.length > limite ? value.substring(0, limite) + '...' : value;
  }
}
