package com.employee.services.impl;

import java.security.SecureRandom;
import java.time.Instant;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.employee.dto.request.EmployeeRequestDTO;
import com.employee.dto.response.EmployeeResponseDTO;
import com.employee.models.Employee;
import com.employee.repositories.EmployeeRepository;
import com.employee.services.EmployeeService;

import org.springframework.security.crypto.password.PasswordEncoder;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {
    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public EmployeeResponseDTO createEmployee(EmployeeRequestDTO employee) {

        Employee savEmployee = employeeRepository.save(
                Employee.builder()
                        .fullname(employee.getFullname())
                        .email(employee.getEmail())
                        .dateOfBirth(employee.getDateOfBirth())
                        .gender(employee.getGender())
                        .phoneNumber(employee.getPhoneNumber())
                        .active(employee.getActive())
                        .hashedPassword(passwordEncoder.encode(generatePassword()))
                        .build());

        EmployeeResponseDTO employeeResponseDTO = EmployeeResponseDTO.from(savEmployee);
        return employeeResponseDTO;
    }

    @Override
    public EmployeeResponseDTO getEmployeeById(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
        return EmployeeResponseDTO.from(employee);
    }

    @Override
    public Page<EmployeeResponseDTO> getAllEmployees(Pageable pageable) {
        Page<Employee> employeePage = employeeRepository.findAll(pageable);
        List<EmployeeResponseDTO> employeeDTOs = employeePage.getContent().stream()
                .map(EmployeeResponseDTO::from)
                .toList();
        return new PageImpl<>(employeeDTOs, pageable, employeePage.getTotalElements());
    }

    @Override
    public EmployeeResponseDTO updateEmployee(Long id, EmployeeRequestDTO employee) {
        Employee existingEmployee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        existingEmployee.setFullname(employee.getFullname());
        existingEmployee.setEmail(employee.getEmail());
        existingEmployee.setDateOfBirth(employee.getDateOfBirth());
        existingEmployee.setGender(employee.getGender());
        existingEmployee.setPhoneNumber(employee.getPhoneNumber());
        existingEmployee.setActive(employee.getActive());
        existingEmployee.setUpdatedAt(Instant.now());

        Employee updatedEmployee = employeeRepository.save(existingEmployee);
        return EmployeeResponseDTO.from(updatedEmployee);
    }

    @Override
    public void deleteEmployee(Long id) {
        Employee existingEmployee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
        employeeRepository.delete(existingEmployee);
    }

    private String generatePassword() {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
        SecureRandom random = new SecureRandom();
        StringBuilder password = new StringBuilder();

        for (int i = 0; i < 12; i++) {
            password.append(chars.charAt(random.nextInt(chars.length())));
        }

        return password.toString();
    }

}