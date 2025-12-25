import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footers',
  standalone: true,
  imports:[CommonModule, RouterModule],
  templateUrl: './footers.component.html',
  styleUrls: ['./footers.component.css']
})
export class FootersComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
