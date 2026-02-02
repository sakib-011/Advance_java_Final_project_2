package com.sakib.final_project_2.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class DriverDto {


    private String id;

    private String bossId;

    private String username;

    private String firstName;
    private String lastName;
    private String email;
    private String phoneNumber;
    private String password;
    private String confirmPassword;


    private LocalDate dateOfBirth;
    private String address;
    private String city;
    private String state;
    private String country;
    private Integer zipCode;

    private String emergencyContactName;
    private String emergencyContactNumber;



    private String drivingLicence;


    private LocalDate drivingLicenceIssueDate;


    private LocalDate drivingLicenceExpiryDate;
    private String licenceType;
    private String issuingAuthority;
    private Integer yearOfDriving;


    private MultipartFile drivingLicenceFront;
    private MultipartFile drivingLicenceBack;
    private MultipartFile profileImage;
    private MultipartFile nidOrPassport;

    private String drivingLicenceFrontImageName;
    private String drivingLicenceBackImageName;
    private String profileImageName;
    private String nidOrPassportImageName;


    private String role;
    private String status;


    private String preReferenceServiceCenter;



}
