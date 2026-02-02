package com.sakib.final_project_2.controllers.error;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class Controller_403 {

    @GetMapping("/four-zero-three")
    public String getFourZeroThree(){
        return "/error/403";
    }
}
