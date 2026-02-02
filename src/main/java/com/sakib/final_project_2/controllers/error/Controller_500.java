package com.sakib.final_project_2.controllers.error;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class Controller_500 {

    @GetMapping("/five-zero-zero")
    public String getFiveZeroZero(){
        return "/error/500";
    }

}
