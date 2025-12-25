import { Directive, ElementRef, Renderer2 } from "@angular/core";

@Directive({
    selector:'[usdToInr]'
})
export class UsdToInrConverter{

    USD_RATE:number = 86;
    constructor(private el:ElementRef, private renderer:Renderer2){ 
       const usd = this.el.nativeElement.value;
       const inr = usd * this.USD_RATE;
    }


}