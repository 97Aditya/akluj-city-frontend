import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  openGoogleMap() {
    window.open(
      'https://www.google.com/maps/search/?api=1&query=Akluj,Maharashtra',
      '_blank'
    );
  }

}
