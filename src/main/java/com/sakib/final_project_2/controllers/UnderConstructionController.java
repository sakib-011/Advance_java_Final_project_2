package com.sakib.final_project_2.controllers;

import com.sakib.final_project_2.dto.VehicleOwnerDto;
import com.sakib.final_project_2.services.JwtService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.client.RestClient;

import java.util.Arrays;
import java.util.List;

@Controller
@RequestMapping("/vehicle-owner")
public class UnderConstructionController {



    private final JwtService jwtService;
    private final RestClient restClient;

    public UnderConstructionController(JwtService jwtService, RestClient restClient) {
        this.jwtService = jwtService;
        this.restClient = restClient;
    }


    @GetMapping("/under-construction")
    public String underConstruction(Model model , @CookieValue("my-token") String token) {


        VehicleOwnerDto vehicleOwnerDto = getVehicleOwner(token);
        model.addAttribute("name" , vehicleOwnerDto.getLastName());
        model.addAttribute("avatarName" , getAvatarName(vehicleOwnerDto.getFirstName() , vehicleOwnerDto.getLastName()));


        model.addAttribute("pageTitle", "Under Construction - AutoHub");
        model.addAttribute("pageHeading", "Under Construction");
        model.addAttribute("pageSubheading", "This feature is coming soon");
        model.addAttribute("mainTitle", "I am Building Something Great");
        model.addAttribute("description", "This feature is currently under development. I am working hard to bring you an amazing experience. Check back soon!");
        model.addAttribute("statusText", "IN DEVELOPMENT");

        return "under-construction";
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