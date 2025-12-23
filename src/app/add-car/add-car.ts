import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CarService } from '../services/car';

@Component({
  selector: 'app-add-car',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-car.html',
  styleUrls: ['./add-car.css'],
})
export class AddCar {
  make = '';
  model = '';
  year: number | '' = '';
  price: number | '' = '';
  isSold = false;

  constructor(private carService: CarService, private router: Router) {}

  addCar() {
    if (!this.make || !this.model || this.year === '' || this.price === '') {
      alert('Please fill in all fields');
      return;
    }

    const payload = {
      make: this.make,
      model: this.model,
      year: Number(this.year),
      price: Number(this.price),
      isSold: this.isSold ? 1 : 0,
    };

    this.carService.addCar(payload).subscribe({
      next: () => {
        alert('Car added successfully');
        this.router.navigate(['/cars']);
      },
      error: (err) => {
        console.error('Failed to add car', err);
        alert('Failed to add car. Check console for details.');
      }
    });
  }
}