package com.sakib.final_project_2.controllers.registration;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class DealerRegistrationController {

    @GetMapping("/registration/car-dealer")
    public String dealerRegistration(){
        return "/registration/dealer-registration";
    }
}
