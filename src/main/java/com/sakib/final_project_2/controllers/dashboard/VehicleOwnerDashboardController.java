package com.sakib.final_project_2.controllers.dashboard;

import com.sakib.final_project_2.dto.AddDriverDto;
import com.sakib.final_project_2.dto.CarDto;
import com.sakib.final_project_2.dto.DriverDto;
import com.sakib.final_project_2.dto.VehicleOwnerDto;
import com.sakib.final_project_2.services.JwtService;
import com.sakib.final_project_2.utility.UploadFile;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClient;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Controller
public class VehicleOwnerDashboardController {

    private final RestClient restClient;
    private final JwtService jwtService;

    public VehicleOwnerDashboardController(RestClient restClient, JwtService jwtService) {
        this.restClient = restClient;
        this.jwtService = jwtService;
    }

    @GetMapping("/vehicle-owner/dashboard")
    public String vehicleOwnerDashboard(@CookieValue(value = "my-token" , required = false) String token , Model model){

        VehicleOwnerDto vehicleOwnerDto = getVehicleOwner(token);
        model.addAttribute("name" , vehicleOwnerDto.getLastName());
        model.addAttribute("avatarName" , getAvatarName(vehicleOwnerDto.getFirstName() , vehicleOwnerDto.getLastName()));
        model.addAttribute("carDto" ,new CarDto());

        List<CarDto> carDtos = getAllCarDetails(token);
        List<DriverDto> driverDtos = getAllDriver(token);



        if(carDtos != null){
            model.addAttribute("cars" , getAllCarDetails(token));
        }

        if(driverDtos != null){
            model.addAttribute("totalDrivers" , driverDtos.size());
            model.addAttribute("drivers" , driverDtos);
        }
        model.addAttribute("totalCars" , getAllCarDetails(token).size());
        model.addAttribute("driverDto" , new DriverDto());



        return "/dashboard/vehicle-owner";
    }



    @PostMapping(value = "/add-new-car" , consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public String addNewCar(@ModelAttribute CarDto carDto, HttpSession httpSession ,@CookieValue("my-token") String token) throws IOException {


        if(carDto.getCarBrand() != null){

            MultiValueMap<String, Object> body = carToBody(carDto);
            body.add("ownerId" , jwtService.getUserId(token));

           Boolean carAdded = restClient.post()
                    .uri("/api/vehicle-owner/add-new-car")
                   .contentType(MediaType.MULTIPART_FORM_DATA)
                   .header("Cookies" , "token" + token)
                    .body(body)
                    .retrieve()
                    .body(Boolean.class);

           if(carAdded){
               System.out.println("Car added Successfully");
               httpSession.setAttribute("carAddedSuccessfully" , "true");
           }else{
               System.out.println("Car added failed");
               httpSession.setAttribute("carAddedFailed" , "true");
           }

        }

        return "redirect:/vehicle-owner/dashboard";
    }


    @PostMapping("/add-new-driver")
    public String addNewDriver(@RequestParam(value = "driverId") String driverId,
                               @CookieValue("my-token") String token,
                               HttpSession httpSession){

        AddDriverDto addDriverDto = new AddDriverDto();
        addDriverDto.setDriverId(driverId);
        addDriverDto.setBossId(jwtService.getUserId(token));

        System.out.println("Driver Id : " + driverId);
        System.out.println("Boss Id : " + jwtService.getUserId(token));

        Boolean addDriver = restClient.post()
                .uri("/api/vehicle-driver/addDriver")
                .header("Cookies" , "token=" + token)
                .body(addDriverDto)
                .retrieve()
                .body(Boolean.class);

        if(addDriver){
            System.out.println("Driver added Successfully");
            httpSession.setAttribute("driverAddedSuccessfully" , "true");
        } else{
            System.out.println("Driver add Failed");
            httpSession.setAttribute("driverAddFailed" , "true");
        }

        return "redirect:/vehicle-owner/dashboard";
    }

    @GetMapping("/vehicle-owner/driver/remove")
    public String removeDriver(@RequestParam("driverId") String driverId , @CookieValue("my-token") String token){

        System.out.println("Delete Driver id : " + driverId);

        if(token == null){
            return null;
        } else{
            String userId =  jwtService.getUserId(token);
            System.out.println("User Id : " + userId);

            Boolean deleteDriver = restClient.delete()
                    .uri("/api/vehicle-owner/driver/remove/{driverId}", driverId)
                    .header("Cookies" , "token" + token)
                    .retrieve()
                    .body(Boolean.class);

            if(deleteDriver){
                System.out.println("Delete Driver Successfully");
            }else{
                System.out.println("Delete Driver Failed");
            }

        }

        return "redirect:/vehicle-owner/dashboard";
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


    private MultiValueMap<String , Object> carToBody(CarDto carDto) throws IOException {



//        private String id;
//        private String ownerId;
//        private String driverId;
//
//        private String carBrand;
//        private String carRegistrationNumber;
//        private String carModel;
//        private Integer manufacturingYear;
//        private String carColor;
//        private String engineType;
//        private Double currentMillage;
//
//        private MultipartFile carImage;
//        private String carImageName;

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("carBrand", carDto.getCarBrand());
        body.add("carModel" , carDto.getCarModel());
        body.add("manufacturingYear" , carDto.getManufacturingYear());
        body.add("carColor" , carDto.getCarColor());
        body.add("engineType" , carDto.getEngineType());
        body.add("currentMillage" , carDto.getCurrentMillage());
        body.add("driverId" , carDto.getDriverId());
        body.add("lastService" , carDto.getLastServiceDate());
        body.add("carRegistrationNumber" , carDto.getCarRegistrationNumber());
        body.add("serviceStatus" , carDto.getServiceStatus());

        return body;
    }




}
