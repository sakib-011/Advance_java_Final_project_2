package com.sakib.final_project_2.controllers.registration;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class OrganizationRegistrationController {

    @GetMapping("/registration/organization")
    public String organizationRegistration(){



        return "registration/organization-registration";
    }

}
