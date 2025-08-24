import axios from "axios";
import type { Employee, EmployeeDTO } from "../type";

const API_URL = "http://localhost:8080";

export interface EmployeeFormData {
  fullname: string;
  email: string;
  dateOfBirth: string;
  gender: "MALE" | "FEMALE";
  phoneNumber: string;
  active: boolean;
}

export const getAllEmployees = async (
  page: number,
  size: number
): Promise<EmployeeDTO> => {
  const response = await axios.get(`${API_URL}/api/employees`, {
    params: { page, size },
  });
  return response.data;
};

export const addEmployee = async (
  employee: EmployeeFormData
): Promise<void> => {
  await axios.post(`${API_URL}/api/employees/create`, employee);
};

export const updateEmployee = async (
  id: number,
  employee: EmployeeFormData
): Promise<Employee> => {
  const response = await axios.put(
    `${API_URL}/api/employees/update/${id}`,
    employee
  );
  return response.data;
};

export const deleteEmployee = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/api/employees/delete/${id}`);
};
