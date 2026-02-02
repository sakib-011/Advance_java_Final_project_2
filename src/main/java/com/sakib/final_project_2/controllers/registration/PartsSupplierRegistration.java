package com.sakib.final_project_2.controllers.registration;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PartsSupplierRegistration {

    @GetMapping("/registration/parts-supplier")
    public String partsSupplierRegistration(){
        return "/registration/parts-supplier-registration";
    }
}
