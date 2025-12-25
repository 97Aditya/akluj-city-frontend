import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'greet',
  standalone:true
})
export class GreetPipe implements PipeTransform {

  transform(value: string): string {
    return `Welcome to, ${value}!`;
  }

}
