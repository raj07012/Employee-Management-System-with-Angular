import { Component } from '@angular/core';
import { EmployeeFormComponent } from './components/employee-form/employee-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmployeeFormComponent],
  template: `
    <!-- Seedha EmployeeFormComponent dikhao -->
    <app-employee-form></app-employee-form>
  `,
})
export class AppComponent {
  title = 'employee-management';
}
