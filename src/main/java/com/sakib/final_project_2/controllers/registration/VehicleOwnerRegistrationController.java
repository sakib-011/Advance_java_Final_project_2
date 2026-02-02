package com.sakib.final_project_2.controllers.registration;

import com.sakib.final_project_2.dto.VehicleOwnerDto;
import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.client.RestClient;

@Controller
public class VehicleOwnerRegistrationController {


    private final RestClient restClient;

    public VehicleOwnerRegistrationController(RestClient restClient) {
        this.restClient = restClient;
    }

    @GetMapping({"/registration/vehicle-owner"})
    public String vehicleOwnerRegistration(Model model){

        model.addAttribute("vehicleOwnerDto" , new VehicleOwnerDto());

        return "/registration/vehicle-owner-registration";
    }


    @PostMapping("/registration/vehicle-owner")
    public String registerVehicleOwner(@ModelAttribute VehicleOwnerDto vehicleOwnerDto , HttpSession httpSession){

        System.out.println("Vehicle Owner Information : ");
        System.out.println("Name : " + vehicleOwnerDto.getFirstName() + " " + vehicleOwnerDto.getLastName());
        System.out.println("Vehicle Number : " + vehicleOwnerDto.getVehicleRegistrationNumber());
        System.out.println("Vehicle Brand : " + vehicleOwnerDto.getVehicleBrand());

        if(vehicleOwnerDto.getRole()==null || vehicleOwnerDto.getRole().isEmpty()){
            vehicleOwnerDto.setRole("VEHICLE_OWNER");
        }

        vehicleOwnerDto.setPhoneNumber(getValidPhoneNumber(vehicleOwnerDto.getPhoneNumber()));

        restClient.post()
                .uri("/api/vehicle-owner/register")
                .body(vehicleOwnerDto)
                .retrieve()
                .toBodilessEntity();

        return "redirect:/login?success=true&type=vehicleOwner";
    }

    private String getValidPhoneNumber(String phoneNumber){

        if (phoneNumber.startsWith("+880")) {
            return "0" + phoneNumber.substring(4);
        }

        return phoneNumber;
    }

}
