import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarService } from '../services/car';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [CommonModule,CarList],
  templateUrl: './car-list.html',
  styleUrls: ['./car-list.css']
})
export class CarList implements OnInit {

  cars: any[] = [];
  loading = true;

  constructor(private carService: CarService) {}

  ngOnInit(): void {
    this.loadCars();
  }

  loadCars() {
    this.carService.getCars().subscribe({
      next: (data) => {
        this.cars = data;
        this.loading = false;
        console.log('Cars from API:', data);
      },
      error: (err) => {
        this.loading = false;
        console.error('API Error:', err);
      }
    });
  }
}
