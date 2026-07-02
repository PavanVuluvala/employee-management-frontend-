import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  Employee,
  EmployeeCreateDto,
  EmployeeUpdateDto,
  DepartmentStat,
  Department,
} from '../models/employee.model';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getEmployees(search?: string, department?: string): Observable<Employee[]> {
    let params = new HttpParams().set('page', '1').set('pageSize', '200');
    if (search) params = params.set('search', search);
    if (department) params = params.set('department', department);
    return this.http.get<Employee[]>(`${this.baseUrl}/employees`, { params });
  }

  getEmployee(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.baseUrl}/employees/${id}`);
  }

  createEmployee(dto: EmployeeCreateDto): Observable<Employee> {
    return this.http.post<Employee>(`${this.baseUrl}/employees`, dto);
  }

  updateEmployee(id: number, dto: EmployeeUpdateDto): Observable<Employee> {
    return this.http.put<Employee>(`${this.baseUrl}/employees/${id}`, dto);
  }

  deleteEmployee(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/employees/${id}`);
  }

  deactivateEmployee(id: number): Observable<any> {
    return this.http.patch(`${this.baseUrl}/employees/${id}/deactivate`, {});
  }

  getStats(): Observable<DepartmentStat[]> {
    return this.http.get<DepartmentStat[]>(`${this.baseUrl}/employees/stats`);
  }

  getDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(`${this.baseUrl}/departments`);
  }
}
