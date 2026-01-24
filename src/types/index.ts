export interface Department {
  id: number;
  name: string;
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
  name: string;
}
