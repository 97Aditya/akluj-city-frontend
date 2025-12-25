import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RestaurantService {
  base = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  getAll(type?: string): Observable<any[]> {
    const url = type ? `${this.base}/restaurants?type=${type}` : `${this.base}/restaurants`;
    return this.http.get<any[]>(url);
  }

  get(id: number) { return this.http.get<any>(`${this.base}/restaurants/${id}`); }
  add(payload: any) { return this.http.post(`${this.base}/restaurants`, payload); }
  update(id: number, payload: any) { return this.http.put(`${this.base}/restaurants/${id}`, payload); }
  delete(id: number) { return this.http.delete(`${this.base}/restaurants/${id}`); }

  uploadFile(fd: FormData) { return this.http.post<{ url: string }>(`${this.base}/upload`, fd); }

  bookReservation(payload: any) { return this.http.post(`${this.base}/reservations`, payload); }
  addReview(payload: any) { return this.http.post(`${this.base}/reviews`, payload); }
}
