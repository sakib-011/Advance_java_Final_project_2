package com.sakib.final_project_2.controllers.error;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class Controller_400 {

    @GetMapping("/four-zero-zero")
    public String getFourZeroZeroPage(){
        return "/error/400";
    }
}
