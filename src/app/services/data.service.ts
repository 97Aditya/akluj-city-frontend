import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {

 private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  getAll<T>(endpoint: string): Observable<T[]> {
    return this.http.get<T[]>(`${this.baseUrl}/${endpoint}`);
  }

  addItem<T>(endpoint: string, item: T): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, item);
  }

  updateItem<T>(endpoint: string, id:number, item: T): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}/${endpoint}/${id}`, item);
  }

  deleteItem<T>(endpoint: string, id:number): Observable<T>{
    return this.http.delete<T>(`${this.baseUrl}/${endpoint}/${id}`);
  }

}
