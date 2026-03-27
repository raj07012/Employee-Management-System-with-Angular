import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { EmployeeListComponent } from '../employee-list/employee-list.component';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, FormsModule, EmployeeListComponent],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css'],
})
export class EmployeeFormComponent implements OnInit {
  name: string = '';
  email: string = '';
  address: string = '';
  phone: string = '';
  gender: string = '';
  designation: string = '';

  cricket: boolean = false;
  swimming: boolean = false;
  reading: boolean = false;

  submitBtnText: string = 'Submit';

  selectedIndex: number = -1;
  employees: Employee[] = [];

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employees = this.employeeService.getEmployees();
  }

  onFormSubmit(): void {
    if (!this.validateForm()) return;

    const data = this.getFormData();

    if (this.selectedIndex === -1) {
      this.employeeService.addEmployee(data);
    } else {
      this.employeeService.updateEmployee(this.selectedIndex, data);
    }

    this.loadEmployees();
    this.resetForm();
  }

  getFormData(): Employee {
    const hobbies: string[] = [];

    if (this.cricket) hobbies.push('Cricket');
    if (this.swimming) hobbies.push('Swimming');
    if (this.reading) hobbies.push('Reading');

    return {
      name: this.name,
      email: this.email,
      address: this.address,
      phone: this.phone,
      gender: this.gender,
      hobbies: hobbies.join(', '),
      designation: this.designation,
    };
  }

  onEdit(index: number): void {
    this.selectedIndex = index;
    const emp = this.employees[index];

    this.name = emp.name;
    this.email = emp.email;
    this.address = emp.address;
    this.phone = emp.phone;
    this.gender = emp.gender;
    this.designation = emp.designation;

    this.cricket = emp.hobbies.includes('Cricket');
    this.swimming = emp.hobbies.includes('Swimming');
    this.reading = emp.hobbies.includes('Reading');

    this.submitBtnText = 'Update';
  }

  onDelete(index: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(index);
      this.loadEmployees();
      this.resetForm();
    }
  }

  resetForm(): void {
    this.name = '';
    this.email = '';
    this.address = '';
    this.phone = '';
    this.gender = '';
    this.designation = '';
    this.cricket = false;
    this.swimming = false;
    this.reading = false;
    this.selectedIndex = -1;
    this.submitBtnText = 'Submit';
  }

  validateForm(): boolean {
    if (this.name === '') {
      alert('Name is required');
      return false;
    }

    if (
      this.email === '' ||
      !this.email.includes('@') ||
      !this.email.includes('.')
    ) {
      alert('Enter valid email');
      return false;
    }

    if (this.phone === '' || this.phone.length !== 10) {
      alert('Phone number must be 10 digits');
      return false;
    }

    if (this.gender === '') {
      alert('Please select gender');
      return false;
    }

    if (this.designation === '' || this.designation === 'Select designation') {
      alert('Please select designation');
      return false;
    }

    return true;
  }
}
