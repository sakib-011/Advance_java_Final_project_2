package com.sakib.final_project_2.controllers.dashboard;


import com.sakib.final_project_2.dto.*;
import com.sakib.final_project_2.services.JwtService;
import io.jsonwebtoken.Jwt;
import org.jspecify.annotations.Nullable;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.client.RestClient;

import java.util.ArrayList;
import java.util.List;

@Controller
public class ServiceCenterDashboardController {

    private final JwtService jwtService;
    private final RestClient restClient;

    public ServiceCenterDashboardController(JwtService jwtService, RestClient restClient) {
        this.jwtService = jwtService;
        this.restClient = restClient;
    }

    @GetMapping("/service-center/dashboard")
    public String serviceCenterDashboard(@CookieValue("my-token") String token , Model model){

        List<BookingInformationDto> bookingInformationDtos = getBookingInformations(token);
        ServiceCenterDto serviceCenterDto = getServiceCenter(token);


        List<CustomerDto> customerDtos = getAllCustomerDto(token);

        if(serviceCenterDto != null){
            model.addAttribute("serviceCenterName" , serviceCenterDto.getBusinessName());
        }

        if(customerDtos != null){
            model.addAttribute("customers" , customerDtos);
        }


        model.addAttribute("totalBooking", bookingInformationDtos.size());
        model.addAttribute("appointments" , bookingInformationDtos);

        return "dashboard/service-center";
    }





    public ServiceCenterDto getServiceCenter(String token){

        if(token == null){
            return null;
        } else{
            String serviceCenterId =  jwtService.getUserId(token);
            System.out.println("User Id : " + serviceCenterId);

            return restClient.get()
                    .uri("/api/service-center/information/{id}", serviceCenterId)
                    .header("Cookies" , "token" + token)
                    .retrieve()
                    .body(ServiceCenterDto.class);
        }

    }

    private List<ServiceBookingDto> getServiceBookingDto(String token){
        if(token == null){
            return null;
        } else{
            String serviceCenterId =  jwtService.getUserId(token);
            System.out.println("User Id : " + serviceCenterId);

            return restClient.get()
                    .uri("/api/service/get-all-booking/service-center/{serviceCenterId}", serviceCenterId)
                    .header("Cookies" , "token" + token)
                    .retrieve()
                    .body(new ParameterizedTypeReference<List<ServiceBookingDto>>() {});
        }
    }

    private List<CarDto> getAllCarDetails(String token){
        if(token == null){
            return null;
        } else{

            return restClient.get()
                    .uri("/api/vehicle-owner/cars-for-service-center")
                    .header("Cookies" , "token" + token)
                    .retrieve()
                    .body(new ParameterizedTypeReference<List<CarDto>>() {});
        }
    }


    private List<DriverDto> getAllDriver(String token){
        if(token == null){
            return null;
        } else{
            String userId =  jwtService.getUserId(token);
            System.out.println("User Id : " + userId);

            return restClient.get()
                    .uri("/api/vehicle-owner/drivers/{id}", userId)
                    .header("Cookies" , "token" + token)
                    .retrieve()
                    .body(new ParameterizedTypeReference<List<DriverDto>>() {});
        }
    }
    private List<ServiceCenterDto> getAllServiceCenter(String token){
        if(token == null){
            return null;
        } else{
            return restClient.get()
                    .uri("/api/service-center/get-all-centes")
                    .header("Cookies" , "token" + token)
                    .retrieve()
                    .body(new ParameterizedTypeReference<List<ServiceCenterDto>>() {});
        }
    }

    private List<VehicleOwnerDto> getAllVehicleOwner(String token){
        if(token == null){
            return null;
        } else{
            return restClient.get()
                    .uri("/api/vehicle-owner/get-all-owner")
                    .header("Cookies" , "token" + token)
                    .retrieve()
                    .body(new ParameterizedTypeReference<List<VehicleOwnerDto>>() {});
        }
    }


    private List<BookingInformationDto> getBookingInformations(String token){

        List<ServiceBookingDto> serviceBookingDtos = getServiceBookingDto(token);
        List<CarDto> carDtos = getAllCarDetails(token);
        List<DriverDto> driverDtos =  getAllDriver(token);
        List<ServiceCenterDto> serviceCenterDtos = getAllServiceCenter(token);
        List<VehicleOwnerDto> vehicleOwnerDtos = getAllVehicleOwner(token);

        List<BookingInformationDto> bookingInformationDtos = new ArrayList<>();

        for (ServiceBookingDto serviceBookingDto : serviceBookingDtos) {

            BookingInformationDto bookingInformationDto = new BookingInformationDto();

            bookingInformationDto.setBookingId(serviceBookingDto.getId());
            bookingInformationDto.setBookingDate(serviceBookingDto.getDateBooking());
            bookingInformationDto.setBookingTime(serviceBookingDto.getTimeBooking());
            bookingInformationDto.setAdditionalNote(serviceBookingDto.getAdditionalNote());


            if (carDtos != null) {
                CarDto carDto = carDtos.stream()
                        .filter(c -> c.getId().equals(serviceBookingDto.getCarId()))
                        .findAny()
                        .orElse(null);

                for(CarDto carDto1 : carDtos){
                    System.out.println("Car id : " + carDto1.getId());
                }

                System.out.println("Car Id : " + serviceBookingDto.getCarId());

                if (carDto != null) {
                    bookingInformationDto.setCarName(carDto.getCarBrand());
                    bookingInformationDto.setCarRegistrationNumber(carDto.getCarRegistrationNumber());
                }
            }


            if (driverDtos != null && serviceBookingDto.getDriverId() != null) {
                DriverDto driverDto = driverDtos.stream()
                        .filter(d -> d.getId().equals(serviceBookingDto.getDriverId()))
                        .findAny()
                        .orElse(null);

                if (driverDto != null) {
                    bookingInformationDto.setDriverName(
                            driverDto.getFirstName() + " " + driverDto.getLastName()
                    );
                    bookingInformationDto.setDriverPhoneNumber(driverDto.getPhoneNumber());
                }
            }


            if(vehicleOwnerDtos != null){
                VehicleOwnerDto vehicleOwnerDto = vehicleOwnerDtos.stream().filter(v-> v.getId().equals(serviceBookingDto.getOwnerId())).findAny().orElse(null);

                bookingInformationDto.setCarOwnerName(vehicleOwnerDto.getFirstName() + " " + vehicleOwnerDto.getLastName());
                bookingInformationDto.setCarOwnerEmail(vehicleOwnerDto.getEmail());
                bookingInformationDto.setCarOwnerPhoneNumber(vehicleOwnerDto.getPhoneNumber());
            }


            if (serviceCenterDtos != null && serviceBookingDto.getServiceCenterId() != null) {

                ServiceCenterDto serviceCenterDto = serviceCenterDtos.stream()
                        .filter(s -> s.getId().equals(serviceBookingDto.getServiceCenterId()))
                        .findFirst()
                        .orElse(null);

                System.out.println("Service Center Name : " + serviceCenterDto.getBusinessName());

                if (serviceCenterDto != null) {
                    bookingInformationDto.setServiceProviderName(serviceCenterDto.getBusinessName());
                    bookingInformationDto.setServiceProviderAddress(serviceCenterDto.getFullAddress());
                    bookingInformationDto.setServiceProviderEmail(serviceCenterDto.getEmail());
                    bookingInformationDto.setServiceProviderPhoneNumber(serviceCenterDto.getPhoneNumber());
                } else {
                    bookingInformationDto.setServiceProviderName("Not Assigned");
                }
            }

            bookingInformationDtos.add(bookingInformationDto);
        }

        return bookingInformationDtos;
    }


    private List<CustomerDto> getAllCustomerDto(String token){
        if(token == null){
            return null;
        } else{

            String providerId = jwtService.getUserId(token);

            return restClient.get()
                    .uri("/api/service-center/get-all-customre/{providerId}" , providerId)
                    .header("Cookies" , "token" + token)
                    .retrieve()
                    .body(new ParameterizedTypeReference<List<CustomerDto>>() {});
        }
    }



}
