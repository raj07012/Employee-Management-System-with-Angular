import { Injectable } from '@angular/core';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private STORAGE_KEY = 'employees';

  private employees: Employee[] = [];

  constructor() {
    this.loadFromStorage();
  }

  getEmployees(): Employee[] {
    return this.employees;
  }

  addEmployee(employee: Employee): void {
    this.employees.push(employee);
    this.saveToStorage();
  }

  updateEmployee(index: number, employee: Employee): void {
    this.employees[index] = employee;
    this.saveToStorage();
  }

  deleteEmployee(index: number): void {
    this.employees.splice(index, 1);
    this.saveToStorage();
  }

  private saveToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.employees));
  }

  private loadFromStorage(): void {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      this.employees = JSON.parse(data);
    }
  }
}
