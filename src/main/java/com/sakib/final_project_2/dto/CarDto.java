package com.sakib.final_project_2.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.util.MultiValueMap;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CarDto {

    private String id;
    private String ownerId;
    private String driverId;

    private String carBrand;
    private String carRegistrationNumber;
    private String carModel;
    private Integer manufacturingYear;
    private String carColor;
    private String engineType;
    private Double currentMillage;
    private String serviceStatus;
    private LocalDate lastServiceDate;
    private String lastService;

}