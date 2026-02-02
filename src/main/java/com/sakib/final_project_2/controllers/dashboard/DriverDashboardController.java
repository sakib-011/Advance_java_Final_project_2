package com.sakib.final_project_2.controllers.dashboard;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class DriverDashboardController {

    @GetMapping("/driver/dashboard")
    public String driverDashboard(){

        return "/dashboard/driver";
    }

}
