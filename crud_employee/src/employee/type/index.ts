export interface Employee {
  id: number;
  fullname: string;
  email: string;
  dateOfBirth: string;
  gender: "MALE" | "FEMALE";
  phoneNumber: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Meta {
  totalElements: number;
  totalPages: number;
  pageNumber: number;
  pageSize: number;
}

export interface EmployeeDTO {
  meta: Meta;
  content: Employee[];
}
