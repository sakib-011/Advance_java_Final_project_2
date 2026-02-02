package com.sakib.final_project_2.dto;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class VehicleOwnerDto {

    private String id;

    //Account Information :
    private String email;
    private String phoneNumber;
    private String password;
    private String confirmPassword;

    //Personal Information :
    private String firstName;
    private String lastName;
    private LocalDate dateOfBirth;
    private String gender;
    private String address;
    private String city;
    private String postCode;

    //Vehicle Information
    private String vehicleRegistrationNumber;
    private String vehicleBrand;
    private String vehicleModel;
    private Integer manufacturedYear;
    private String engineType;
    private String vehicleColor;
    private Double currentMillage;

    //Check boolean terms and condition
    private boolean termsAndPrivacy;
    private boolean promotionalUpdate;

    private String role;
}
