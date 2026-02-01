import { Employee, EmployeeFormData, Department, DepartmentFormData, EmployeeResponse } from "@/types";

// Configure this to point to your Spring Boot backend
const API_BASE_URL = "";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || `HTTP error! status: ${response.status}`);
  }
  // return response.json();
   const text = await response.text();
  return text ? JSON.parse(text) : ({} as T);
}

// Employee API
export const employeeApi = {
  getAll: async (): Promise<EmployeeResponse[]> => {
    const response = await fetch(`http://localhost:8080/api/employees`);
    return handleResponse<EmployeeResponse[]>(response);
  },

  getById: async (id: number): Promise<EmployeeResponse> => {
    const response = await fetch(`http://localhost:8080/api/employees/${id}`);
    return handleResponse<EmployeeResponse>(response);
  },

  create: async (data: EmployeeFormData): Promise<EmployeeResponse> => {
    const response = await fetch(`http://localhost:8080/api/employees`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse<EmployeeResponse>(response);
  },

  update: async (
    id: number,
    data: EmployeeFormData
  ): Promise<EmployeeResponse> => {
    const response = await fetch(`http://localhost:8080/api/employees/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse<EmployeeResponse>(response);
  },

  delete: async (id: number): Promise<void> => {
    const response = await fetch(`http://localhost:8080/api/employees/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  },
};


// Department API
export const departmentApi = {
  getAll: async (): Promise<Department[]> => {
    const response = await fetch(`http://localhost:8080/api/departments`);
    return handleResponse<Department[]>(response);
  },

  getById: async (id: number): Promise<Department> => {
    const response = await fetch(`http://localhost:8080/api/departments/${id}`);
    return handleResponse<Department>(response);
  },

  create: async (data: DepartmentFormData): Promise<Department> => {
    const response = await fetch(`http://localhost:8080/api/departments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse<Department>(response);
  },

  update: async (id: number, data: DepartmentFormData): Promise<Department> => {
    const response = await fetch(`http://localhost:8080/api/departments/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse<Department>(response);
  },

  delete: async (id: number): Promise<void> => {
    const response = await fetch(`http://locahost:8080/api/departments/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  },
};
