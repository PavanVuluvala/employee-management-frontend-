export interface Employee {
  employeeId: number;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phoneNumber?: string | null;
  department: string;
  designation: string;
  salary: number;
  dateOfJoining: string;
  isActive: boolean;
}

export interface EmployeeCreateDto {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string | null;
  department: string;
  designation: string;
  salary: number;
}

export interface EmployeeUpdateDto extends EmployeeCreateDto {
  isActive: boolean;
}

export interface DepartmentStat {
  department: string;
  totalEmployees: number;
  averageSalary: number;
  activeCount: number;
}

export interface Department {
  departmentId: number;
  departmentName: string;
  description?: string | null;
  employeeCount: number;
}
