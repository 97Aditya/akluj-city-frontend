import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports:[CommonModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit {

    // Replace these URLs with your actual image paths
  images: string[] = [
    'assets/images/a1.jpg',
    'assets/images/s1.jpg',
    'assets/images/f1.jpg',
    'assets/images/aklujfort.jpg.jpg',
    'assets/images/anandiganeshtemple.jpg',
    'assets/images/smv.jpg.jpg',
    'assets/images/aklaitemple.jpg',
    'assets/images/Aklaidevi.jpg.jpg',
    'assets/images/parvatiTemple.jpg',
    'assets/images/river.jpg',
    'assets/images/shivshrushtimuseum.jpg',
    'assets/images/splashmount.jpg.jpg',


  ];
  constructor() { }

  ngOnInit(): void {
  }
  

}
