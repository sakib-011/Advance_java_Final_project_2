package com.sakib.final_project_2.dto;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CustomerDto {

    private String id;

    private String userId;
    private String userName;
    private String userEmail;
    private String userPhoneNumber;
    private String customerAddress;
    private String customerCity;

    private String serviceProviderId;

}
