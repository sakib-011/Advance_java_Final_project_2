package com.sakib.final_project_2.dto;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BookingInformationDto {

    private String bookingId;
    private String carName;
    private String carRegistrationNumber;
    private String driverName;
    private String bookingDate;
    private String serviceProviderName;
    private String serviceProviderAddress;
    private String startingCost;
    private String bookingTime;
    private String carOwnerName;
    private String carOwnerPhoneNumber;
    private String carOwnerEmail;
    private String serviceProviderEmail;
    private String serviceProviderPhoneNumber;
    private String driverPhoneNumber;
    private String additionalNote;


}
