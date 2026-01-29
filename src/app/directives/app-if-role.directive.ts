import { Directive, ElementRef, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appAppIfRole]',
  standalone: true
})
export class AppIfRoleDirective {


  @Input() set appAppIfRole(role: string) {
    const userRole = 'ROLE_ADMIN'; // This would typically come from an authentication service

    if (role === userRole) {
      this.viewContainerRef.createEmbeddedView(this.templateRef);
    } else if (role !== userRole) {
      this.viewContainerRef.clear();
    }
  }

  constructor(private el: ElementRef, private templateRef: TemplateRef<any>, private viewContainerRef: ViewContainerRef) { }

}
