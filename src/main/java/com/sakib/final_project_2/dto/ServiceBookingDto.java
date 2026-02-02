package com.sakib.final_project_2.dto;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ServiceBookingDto {

    private String id;

    private String serviceCenterId;
    private String carId;
    private String driverId;
    private String ownerId;

    private LocalDate bookingDate;
    private LocalTime bookingTime;

    private String dateBooking;
    private String timeBooking;

    private String additionalNote;

}
