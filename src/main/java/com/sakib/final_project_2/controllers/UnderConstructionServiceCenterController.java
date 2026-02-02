package com.sakib.final_project_2.controllers;

import com.sakib.final_project_2.dto.VehicleOwnerDto;
import com.sakib.final_project_2.services.JwtService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.client.RestClient;


@Controller
@RequestMapping("/service-center")
public class UnderConstructionServiceCenterController {

    @GetMapping("/under-construction")
    public String underConstruction(Model model , @CookieValue("my-token") String token) {

        model.addAttribute("pageTitle", "Under Construction - AutoHub");
        model.addAttribute("pageHeading", "Under Construction");
        model.addAttribute("pageSubheading", "This feature is coming soon");
        model.addAttribute("mainTitle", "I am Building Something Great");
        model.addAttribute("description", "This feature is currently under development. I am working hard to bring you an amazing experience. Check back soon!");
        model.addAttribute("statusText", "IN DEVELOPMENT");

        return "under-construction-service-center";
    }

}
