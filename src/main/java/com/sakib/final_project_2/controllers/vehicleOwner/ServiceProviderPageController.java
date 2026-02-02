package com.sakib.final_project_2.controllers.vehicleOwner;


import com.sakib.final_project_2.dto.*;
import com.sakib.final_project_2.services.JwtService;
import jakarta.servlet.http.HttpSession;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClient;

import java.io.IOException;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Objects;

@Controller
public class ServiceProviderPageController {

    private final JwtService jwtService;
    private final RestClient restClient;

    public ServiceProviderPageController(JwtService jwtService, RestClient restClient) {
        this.jwtService = jwtService;
        this.restClient = restClient;
    }


    @GetMapping("/find/service-provider")
    public String getServiceProvider(@CookieValue("my-token") String token , Model model,
                                     @RequestParam(value = "providerId" , required = false) String providerId, HttpSession httpSession){



        VehicleOwnerDto vehicleOwnerDto = getVehicleOwner(token);
        model.addAttribute("name" , vehicleOwnerDto.getLastName());
        model.addAttribute("avatarName" , getAvatarName(vehicleOwnerDto.getFirstName() , vehicleOwnerDto.getLastName()));

        List<ServiceCenterDto> serviceCenterDtos = getAllServiceCenter(token);
        if(serviceCenterDtos != null){
            System.out.println("Service center get succssfully");
            model.addAttribute("providers" , serviceCenterDtos);
            model.addAttribute("providerCount" , serviceCenterDtos.size());
        }

        if(providerId != null){
            model.addAttribute("showBookingModel" , true);
            model.addAttribute("providerName" , getProviderName(providerId , serviceCenterDtos));
            model.addAttribute("providerId" , providerId);
            httpSession.setAttribute("serviceProviderId" , providerId);
        }

        List<CarDto> carDtos = getAllCarDetails(token);

        if(carDtos != null){
            model.addAttribute("vehicleDtoList" , getAllCarDetails(token));
        }

        List<DriverDto> driverDtos = getAllDriver(token);

        if(driverDtos != null){
            model.addAttribute("driverDtoList" , driverDtos);
        }


        model.addAttribute("serviceBookingDto" , new ServiceBookingDto());


        return "vehicle-owner/service-provider-page";
    }


    @PostMapping("/vehicle-owner/confirm-booking")
    public String bookService(@ModelAttribute ServiceBookingDto serviceBookingDto , @CookieValue("my-token") String token, HttpSession httpSession) throws IOException {


        if(serviceBookingDto.getServiceCenterId() != null){

            MultiValueMap<String , Object> body = mapMultiPartToString(serviceBookingDto);
            String userId = jwtService.getUserId(token);
            body.add("ownerId" , userId);

            String providerId = (String) httpSession.getAttribute("serviceProviderId");
            body.add("serviceCenterId" , providerId);
           Boolean confirmBooking =  restClient.post()
                    .uri("/api/service/booking")
                    .contentType(MediaType.MULTIPART_FORM_DATA)
                    .body(body)
                    .retrieve()
                   .body(Boolean.class);

           if(confirmBooking){
               System.out.println("Service Booking successful");
           } else{
               System.out.println("Service Booking failed");
           }

        }

        return "redirect:/find/service-provider";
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


    private String getProviderName(String providerId , List<ServiceCenterDto> serviceCenterDtos ){

        ServiceCenterDto serviceCenterDto =
                serviceCenterDtos.stream()
                        .filter(s -> s.getId().equals(providerId))
                        .findFirst()
                        .orElse(null);

        return serviceCenterDto.getBusinessName();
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


    private MultiValueMap<String, Object> mapMultiPartToString(ServiceBookingDto dto) throws IOException {

        MultiValueMap<String , Object> body = new LinkedMultiValueMap<>();

//
//        private String id;
//
//        private String serviceCenterId;
        body.add("serviceCenterId" , dto.getServiceCenterId());

//        private String carId;
        body.add("carId" , dto.getCarId());

//        private String driverId;
        body.add("driverId" , dto.getDriverId());

//        private String ownerId;

//
//        private LocalDate bookingDate;
//        private LocalTime bookingTime;
//
//        private String dateBooking;
        body.add("dateBooking" , dto.getBookingDate());

//        private String timeBooking;
        body.add("timeBooking" , dto.getBookingTime());

//
//        private String additionalNote;
        body.add("additionalNote" , dto.getAdditionalNote());


        return body;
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
