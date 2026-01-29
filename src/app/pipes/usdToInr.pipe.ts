import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'usdToInr',
  standalone:true
})
export class UsdToInrPipe  implements PipeTransform {

  transform(value: number | null | undefined, rate: number = 89.83): string{
    if(!value) return '';

    const inr = value * rate;
    return `₹${inr.toFixed(2)}`;
  }

}
