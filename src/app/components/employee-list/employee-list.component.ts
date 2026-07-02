import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, debounceTime } from 'rxjs';
import { Employee, DepartmentStat } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { EmployeeFormComponent } from '../employee-form/employee-form.component';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, EmployeeFormComponent],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css',
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  stats: DepartmentStat[] = [];
  departmentNames: string[] = [];

  searchTerm = '';
  selectedDepartment = '';

  apiOnline: boolean | null = null;
  loading = false;
  loadError = '';

  modalOpen = false;
  editingEmployee: Employee | null = null;

  toastMessage = '';
  toastError = false;
  private toastTimer: any;

  private searchSubject = new Subject<void>();
  private deptColorMap = new Map<string, number>();

  constructor(private employeeService: EmployeeService) {
    this.searchSubject.pipe(debounceTime(300)).subscribe(() => this.loadEmployees());
  }

  ngOnInit(): void {
    this.loadEmployees();
    this.loadStats();
  }

  onSearchChange(): void {
    this.searchSubject.next();
  }

  loadEmployees(): void {
    this.loading = true;
    this.loadError = '';
    this.employeeService.getEmployees(this.searchTerm.trim(), this.selectedDepartment).subscribe({
      next: (data) => {
        this.employees = data;
        this.loading = false;
        this.apiOnline = true;
      },
      error: (err) => {
        this.loading = false;
        this.apiOnline = false;
        this.loadError = err?.message || 'Could not reach the API.';
      },
    });
  }

  loadStats(): void {
    this.employeeService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.departmentNames = [...new Set(data.map((s) => s.department))];
      },
      error: () => {
        this.stats = [];
      },
    });
  }

  refresh(): void {
    this.loadEmployees();
    this.loadStats();
  }

  deptClass(dept: string): string {
    if (!this.deptColorMap.has(dept)) {
      this.deptColorMap.set(dept, this.deptColorMap.size % 5);
    }
    return `dept-${this.deptColorMap.get(dept)}`;
  }

  formattedId(id: number): string {
    return '#' + String(id).padStart(4, '0');
  }

  currency(n: number): string {
    return '₹' + Math.round(n).toLocaleString('en-IN');
  }

  openAddModal(): void {
    this.editingEmployee = null;
    this.modalOpen = true;
  }

  openEditModal(emp: Employee): void {
    this.editingEmployee = emp;
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
    this.editingEmployee = null;
  }

  onSaved(): void {
    this.closeModal();
    this.showToast(this.editingEmployee ? 'Employee updated' : 'Employee added');
    this.refresh();
  }

  deleteEmployee(emp: Employee): void {
    if (!confirm(`Remove ${emp.fullName} from the roster? This can't be undone.`)) return;
    this.employeeService.deleteEmployee(emp.employeeId).subscribe({
      next: () => {
        this.showToast('Employee removed');
        this.refresh();
      },
      error: (err) => {
        this.showToast(err?.error?.message || 'Delete failed', true);
      },
    });
  }

  private showToast(message: string, isError = false): void {
    this.toastMessage = message;
    this.toastError = isError;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => (this.toastMessage = ''), 2800);
  }
}
