import { Directive, ElementRef, OnInit } from '@angular/core';

@Directive({
  selector: '[appPanelTitle]',
  standalone: true
})
export class PanelTitleDirective implements OnInit{

  constructor(private elementRef: ElementRef<HTMLElement>) { }

  ngOnInit(): void {
    const el = this.elementRef.nativeElement;
    el.style.fontSize = '24px';
    el.style.fontWeight = 'bold';
    el.style.marginBottom = '15px';
    el.style.color = '#2c3e50';
  }
}
