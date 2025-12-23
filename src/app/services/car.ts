import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CarService {

  private apiUrl = 'https://localhost:7220/api/Cars'; 

  constructor(private http: HttpClient) {}

  private getHeaders() {
    return new HttpHeaders({
      'X-API-KEY': 'car-selling-secret-key-123'
    });
  }

  getCars() {
  return this.http.get<any[]>(
    this.apiUrl,
    {
      headers: {
        'X-API-KEY': 'car-selling-secret-key-123'
      }
    }
  );
}

  addCar(car: any) {
    return this.http.post<any>(this.apiUrl, car, {
      headers: this.getHeaders()
    });
  }
}
