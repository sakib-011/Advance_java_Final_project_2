package com.sakib.final_project_2.controllers.vehicleOwner;

import com.sakib.final_project_2.dto.*;
import com.sakib.final_project_2.services.JwtService;
import jakarta.servlet.http.HttpSession;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.client.RestClient;

import java.util.ArrayList;
import java.util.List;

@Controller
public class BookingPageController {

    private final JwtService jwtService;
    private final RestClient restClient;
    private final HttpSession httpSession;

    public BookingPageController(JwtService jwtService, RestClient restClient, HttpSession httpSession) {
        this.jwtService = jwtService;
        this.restClient = restClient;
        this.httpSession = httpSession;
    }

    @GetMapping("/vehicle-owner/service-booking-page")
    public String getBookingPage(@CookieValue("my-token") String token ,
                                 Model model,
                                 @RequestParam(value = "cancelId" , required = false) String cancelId, HttpSession httpSession){



        VehicleOwnerDto vehicleOwnerDto = getVehicleOwner(token);
        model.addAttribute("name" , vehicleOwnerDto.getLastName());
        model.addAttribute("avatarName" , getAvatarName(vehicleOwnerDto.getFirstName() , vehicleOwnerDto.getLastName()));

        List<BookingInformationDto> bookingInformationDtos = getBookingInformations(token);

        if(bookingInformationDtos != null){
            model.addAttribute("serviceBookingDto" , bookingInformationDtos);
        }

        if(cancelId != null){
            httpSession.setAttribute("bookingCancelId" , cancelId);
            httpSession.setAttribute("cancelBooking" , true);
            httpSession.setAttribute("token" , token);
            CancelBooking(httpSession);
        }

        return "/vehicle-owner/booking-page";
    }



    public void CancelBooking(HttpSession httpSession){
        String bookingId = (String) httpSession.getAttribute("bookingCancelId");
        Boolean cancelBooking = (Boolean) httpSession.getAttribute("cancelBooking");
        String token = (String) httpSession.getAttribute("token");

        if(cancelBooking){

                String userId =  jwtService.getUserId(token);
                System.out.println("User Id : " + userId);

           Boolean bookingCancel = restClient.delete()
                        .uri("/api/service/cancel-booking/{bookingId}", bookingId)
                        .header("Cookies" , "token" + token)
                        .retrieve()
                        .body(Boolean.class);

           if(bookingCancel){
               System.out.println("Booking Cancel Successfully");
           }else{
               System.out.println("Booking cancel failed");
           }

        }

    }

    private List<ServiceBookingDto> getServiceBookingDto(String token){
        if(token == null){
            return null;
        } else{
            String userId =  jwtService.getUserId(token);
            System.out.println("User Id : " + userId);

            return restClient.get()
                    .uri("/api/service/get-all-booking/{ownerId}", userId)
                    .header("Cookies" , "token" + token)
                    .retrieve()
                    .body(new ParameterizedTypeReference<List<ServiceBookingDto>>() {});
        }
    }

    private List<CarDto> getAllCarDetails(String token){
        if(token == null){
            return null;
        } else{
            String userId =  jwtService.getUserId(token);
            System.out.println("User Id : " + userId);

            return restClient.get()
                    .uri("/api/vehicle-owner/cars/{id}", userId)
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


    private List<BookingInformationDto> getBookingInformations(String token){

        List<ServiceBookingDto> serviceBookingDtos = getServiceBookingDto(token);
        List<CarDto> carDtos = getAllCarDetails(token);
        List<DriverDto> driverDtos =  getAllDriver(token);
        List<ServiceCenterDto> serviceCenterDtos = getAllServiceCenter(token);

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
                        .findFirst()
                        .orElse(null);

                if (carDto != null) {
                    bookingInformationDto.setCarName(carDto.getCarBrand());
                    bookingInformationDto.setCarRegistrationNumber(carDto.getCarRegistrationNumber());
                }
            }


            if (driverDtos != null && serviceBookingDto.getDriverId() != null) {
                DriverDto driverDto = driverDtos.stream()
                        .filter(d -> d.getId().equals(serviceBookingDto.getDriverId()))
                        .findFirst()
                        .orElse(null);

                if (driverDto != null) {
                    bookingInformationDto.setDriverName(
                            driverDto.getFirstName() + " " + driverDto.getLastName()
                    );
                    bookingInformationDto.setDriverPhoneNumber(driverDto.getPhoneNumber());
                }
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


    public VehicleOwnerDto getVehicleOwner(String token){

        if(token == null){
            return null;
        } else{
            String userId =  jwtService.getUserId(token);
            System.out.println("User Id : " + userId);

            return restClient.get()
                    .uri("/api/vehicle-owner/information/{id}", userId)
                    .header("Cookies" , "token" + token)
                    .retrieve()
                    .body(VehicleOwnerDto.class);
        }

    }


    private String getAvatarName(String firstName , String lastName){

        if(lastName != null){

            char first = firstName.charAt(0);
            char second = lastName.charAt(0);

            return "" + first + second;
        }else{
            return "SA";
        }

    }


}
