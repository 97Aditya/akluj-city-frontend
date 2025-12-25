import { Directive, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appBackgroundColor]',
  standalone:true
})
export class BackgroundColorDirective {

  constructor(private el:ElementRef, private renderer:Renderer2) {
    this.renderer.setStyle(this.el.nativeElement, 'background-color', 'yellow');
    this.renderer.setStyle(this.el.nativeElement, 'color', 'red');
   }

}
