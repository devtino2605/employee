package com.employee.dto.response;

import java.sql.Date;
import java.time.Instant;

import com.employee.enums.Gender;
import com.employee.models.Employee;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class EmployeeResponseDTO {
    private Long id;
    private String fullname;
    private String email;
    private Date dateOfBirth;
    private Gender gender;
    private String phoneNumber;
    private Boolean active;
    private String hashedPassword;
    private Instant createdAt;
    private Instant updatedAt;

    public static EmployeeResponseDTO from(Employee employee) {
        return EmployeeResponseDTO.builder()
                .id(employee.getId())
                .fullname(employee.getFullname())
                .email(employee.getEmail())
                .dateOfBirth(employee.getDateOfBirth())
                .gender(employee.getGender())
                .phoneNumber(employee.getPhoneNumber())
                .active(employee.getActive())
                .hashedPassword(employee.getHashedPassword())
                .createdAt(employee.getCreatedAt())
                .updatedAt(employee.getUpdatedAt())
                .build();
    }
}