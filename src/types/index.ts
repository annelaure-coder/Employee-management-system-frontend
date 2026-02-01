export interface Department {
  id: number;
  departmentName: string;
}

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  imageUrl?: string;
  salary: number;
  department: Department;
}

export interface EmployeeFormData {
  firstName: string;
  lastName: string;
  email: string;
  imageUrl?: string;
  salary: number;
  departmentId: number;
}

export interface DepartmentFormData {
  departmentName: string;
}
export interface EmployeeResponse {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  salary: number;
  imageUrl?: string;
  departmentName?: string | null;
  departmentId:number;
}
