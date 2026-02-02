package com.sakib.final_project_2.dto;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MechanicDto {

    private String id;
    private String email;
    private String phoneNumber;
    private String password;

    private String confirmPassword;

    private String firstName;
    private String lastName;
    private LocalDate dateOfBirth;
    private String gender;
    private String nidNumber;
    private String currentAddress;
    private String city;
    private String postalCode;
    private Integer yearOfExperience;
    private String specialization;
    private List<String> vehicleType;

    private String grageName;
    private String workshopAddress;
    private String serviceArea;
    private Double serviceRate;
    private Integer serviceRadius;

    private MultipartFile nidPhoto;
    private MultipartFile profilePhoto;
    private MultipartFile tradeLicense;
    private MultipartFile professionalCertificate;

    private String bankAccountNumber;
    private String bankName;
    private String mobileBankingNumber;

    private Boolean isAvailableInEmergency;

    private String role;

}
