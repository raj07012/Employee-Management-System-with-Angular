import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css'],
})
export class EmployeeListComponent {
  @Input() employees: Employee[] = [];

  @Output() editEmployee = new EventEmitter<number>();

  @Output() deleteEmployee = new EventEmitter<number>();

  onEdit(index: number): void {
    this.editEmployee.emit(index);
  }

  onDelete(index: number): void {
    this.deleteEmployee.emit(index);
  }
}
