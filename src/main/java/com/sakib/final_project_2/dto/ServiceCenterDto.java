package com.sakib.final_project_2.dto;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ServiceCenterDto {

    private String id;
    private String businessName;
    private String ownerName;
    private String businessType;
    private String email;
    private String phoneNumber;

    private String role;

    private String fullAddress;
    private String city;
    private String state;
    private String zipCode;

    private Integer yearOfBusiness;

    private Integer numberOfEmployees;

    private String password;
    private String confirmPassword;

    private List<String> servicesOffered;
    private List<String> workingDays;

    private LocalTime openingTime;
    private LocalTime closingTime;

    private String timeOpening;
    private String timeClosing;

    private String businessLicenseNumber;
    private String taxNumber;

    private MultipartFile businessLicenseDocument;
    private MultipartFile gstCertificate;
    private MultipartFile shopPhoto;

    private String businessLicenseDocumentName;
    private String gstCertificateName;
    private String shopPhotoName;

    private String startingPrice;

    private String bankAccountHolderName;
    private String bankName;
    private String branchName;
    private String accountNumber;
    private String ifscNumber;
    private String mobileBankingNumber;

}
