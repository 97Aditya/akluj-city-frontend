import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone:true,
  imports:[CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {

  places = [
  { name: 'Aklaidevi Temple', img: 'assets/images/aklaitemple.jpg', desc: 'A famous and ancient temple dedicated to Goddess Aklaidevi.' },
  { name: 'Shivshrushti Museum', img: 'assets/images/shivshrushtimuseum.jpg', desc: 'A museum showcasing Maratha history and Shivaji Maharaj’s legacy.' },
  { name: 'Nira River Bank', img: 'assets/images/river.jpg', desc: 'Beautiful riverbank known for its serene sunset views.' },
  { name: 'Anandi Ganesh Mandir', img: 'assets/images/anandiganeshtemple.jpg', desc: 'A holy temple attracting thousands of devotees.' }
];


  slides = [
    { title: '🌸 Aklaidevi Temple', desc: 'A spiritual center and one of the most visited temples in the region.', imgUrl:'assets/images/a1.jpg' },
    { title: '🏰 Historical Places', desc: 'Akluj Fort and other historical spots that showcase Maratha heritage.', imgUrl:'assets/images/aklujfort.jpg.jpg'},
    { title: '🎉 Festivals', desc: 'Ganesh Chaturthi, Navratri, and other grand cultural celebrations.', imgUrl:'assets/images/f1.jpg' }
  ];


  currentSlide = 0;
  slideInterval: any;
  constructor(private router:Router) { }

  ngOnInit(): void {
    this.startAutoSlide();

  }


  startAutoSlide() {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 30000); // 30 seconds per slide
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  navigateToAbout(){
  this.router.navigate(['/about']);
  }

  navigateToGallery(){
    this.router.navigate(['panel/gallery']);
    }

  navigateToContact(){
    this.router.navigate(['panel/contact']);
    }

  ngOnDestroy(): void {
    clearInterval(this.slideInterval);
  }
}
