package com.employee.services;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.employee.dto.request.EmployeeRequestDTO;
import com.employee.dto.response.EmployeeResponseDTO;

public interface EmployeeService {
    EmployeeResponseDTO createEmployee(EmployeeRequestDTO employee);

    EmployeeResponseDTO getEmployeeById(Long id);

    Page<EmployeeResponseDTO> getAllEmployees(Pageable pageable);

    EmployeeResponseDTO updateEmployee(Long id, EmployeeRequestDTO employee);

    void deleteEmployee(Long id);
}