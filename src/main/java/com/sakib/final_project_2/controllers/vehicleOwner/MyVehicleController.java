package com.sakib.final_project_2.controllers.vehicleOwner;

import com.sakib.final_project_2.dto.CarDto;
import com.sakib.final_project_2.dto.VehicleOwnerDto;
import com.sakib.final_project_2.services.JwtService;
import jakarta.servlet.http.HttpSession;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.client.RestClient;

import java.io.IOException;
import java.util.List;

@Controller
public class MyVehicleController {

    private final RestClient restClient;
    private final JwtService jwtService;

    public MyVehicleController(RestClient restClient, JwtService jwtService) {
        this.restClient = restClient;
        this.jwtService = jwtService;
    }

    @GetMapping("/vehicle-owner/my-vehicle")
    public String myVehicle(@CookieValue(value = "my-token" , required = false) String token , Model model){




        VehicleOwnerDto vehicleOwnerDto = getVehicleOwner(token);
        model.addAttribute("name" , vehicleOwnerDto.getLastName());
        model.addAttribute("avatarName" , getAvatarName(vehicleOwnerDto.getFirstName() , vehicleOwnerDto.getLastName()));


        List<CarDto> carDtos = getAllCarDetails(token);

        if(carDtos != null){
            model.addAttribute("cars" , carDtos);
            model.addAttribute("totalCars" , carDtos.size());
            model.addAttribute("activeCar" , getTotalActiveCar(carDtos));
            model.addAttribute("inactiveCar" , getTotalInactiveCar(carDtos));
        }

    model.addAttribute("carDto" , new CarDto());
        return "/vehicle-owner/my-vehicle";
    }

    private Long getTotalActiveCar(List<CarDto> carDtos) {

        return carDtos.stream().filter(c-> c.getServiceStatus()!=null && c.getServiceStatus().equals("Good")).count();

    }

    private Long getTotalInactiveCar(List<CarDto> carDtos){
        return carDtos.size() - carDtos.stream().filter(c-> c.getServiceStatus()!=null && c.getServiceStatus().equals("Good")).count();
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



    @PostMapping(value = "/my-vehicle/add-new-car" , consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public String addNewCar(@ModelAttribute CarDto carDto, HttpSession httpSession , @CookieValue("my-token") String token) throws IOException {


        if(carDto.getCarBrand() != null){

            MultiValueMap<String, Object> body = carToBody(carDto);
            body.add("ownerId" , jwtService.getUserId(token));

            Boolean carAdded = restClient.post()
                    .uri("/api/vehicle-owner/add-new-car")
                    .contentType(MediaType.MULTIPART_FORM_DATA)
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

        return "redirect:/vehicle-owner/my-vehicle";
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
