import { Pipe, PipeTransform } from '@angular/core';
import { Creator } from '../interfaces/hero.interface';

@Pipe({
  name: 'heroCreator'
})

export class heroCreatorPipe implements PipeTransform {
  transform(value: number): string {
    return value === 1 ? 'Marvel' : 'DC'
  }
}
