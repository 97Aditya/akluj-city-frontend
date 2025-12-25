import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Tourist {
  id?: number;
  name: string;
  description: string;
  location: string;
}

@Injectable({
  providedIn: 'root'
})
export class TouristService {
  baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  getAll<T>(endpoint: string): Observable<T[]> {
    return this.http.get<T[]>(`${this.baseUrl}/${endpoint}`);
  }

  addItem<T>(endpoint: string, item: T): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, item);
  }

  updateItem<T>(endpoint: string, id: number, item: T): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}/${endpoint}/${id}`, item);
  }

  deleteItem(endpoint: string, id: number) {
    return this.http.delete(`${this.baseUrl}/${endpoint}/${id}`);
  }

  uploadFile(file: FormData): Observable<{ url: string }> {
    
    return this.http.post<{ url: string }>(`${this.baseUrl}/upload`, file);
  }
}
