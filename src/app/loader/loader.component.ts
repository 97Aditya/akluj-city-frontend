import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { LoaderService } from '../services/loader.service';

@Component({
  selector: 'app-loader',
  standalone:true,
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.css']
})
export class LoaderComponent implements OnInit {

  loading !: Observable<boolean>;
  constructor(private loaderService: LoaderService) { 
    this.loading = this.loaderService.isLoading.asObservable();
  }

  ngOnInit(): void {
  }

}
