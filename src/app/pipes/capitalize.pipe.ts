import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'capitalize',
  standalone: true
})
export class CapitalizePipe implements PipeTransform {

  transform(value: string | null): string {
    let str = ''
    if (!value) return '';
    // for (let i = 0; i < value.length; i++) {
    //   str +=value.charAt(i).toUpperCase();
    // }
    for (let i = 0; i < value?.length; i++) {
      const code = value.charCodeAt(i);
      if (code >= 97 && code <= 122) {
        str += String.fromCharCode(code - 32)
      } else {
        str += value[i]
      }
    }

    return str;
  }

}
