package com.sakib.final_project_2.controllers.registration;


import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class RegistrationHomeController {


    @GetMapping("/registration/home")
    public String registrationHome(){


        return "/registration/registration-home";
    }

}
