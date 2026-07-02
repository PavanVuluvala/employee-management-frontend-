import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css',
})
export class EmployeeFormComponent implements OnChanges {
  @Input() open = false;
  @Input() editingEmployee: Employee | null = null;
  @Input() departmentSuggestions: string[] = [];

  @Output() closed = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  form: FormGroup;
  errorMessage = '';
  saving = false;

  constructor(private fb: FormBuilder, private employeeService: EmployeeService) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: [''],
      department: ['', Validators.required],
      designation: ['', Validators.required],
      salary: [0, [Validators.required, Validators.min(0)]],
      isActive: [true],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editingEmployee']) {
      this.errorMessage = '';
      if (this.editingEmployee) {
        this.form.patchValue({
          firstName: this.editingEmployee.firstName,
          lastName: this.editingEmployee.lastName,
          email: this.editingEmployee.email,
          phoneNumber: this.editingEmployee.phoneNumber ?? '',
          department: this.editingEmployee.department,
          designation: this.editingEmployee.designation,
          salary: this.editingEmployee.salary,
          isActive: this.editingEmployee.isActive,
        });
      } else {
        this.form.reset({ firstName: '', lastName: '', email: '', phoneNumber: '', department: '', designation: '', salary: 0, isActive: true });
      }
    }
  }

  get isEditing(): boolean {
    return !!this.editingEmployee;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.errorMessage = '';
    this.saving = true;
    const value = this.form.value;

    const request$ = this.isEditing
      ? this.employeeService.updateEmployee(this.editingEmployee!.employeeId, value)
      : this.employeeService.createEmployee(value);

    request$.subscribe({
      next: () => {
        this.saving = false;
        this.saved.emit();
      },
      error: (err) => {
        this.saving = false;
        this.errorMessage = err?.error?.message || 'Something went wrong. Please try again.';
      },
    });
  }

  cancel(): void {
    this.closed.emit();
  }
}
