package com.sakib.final_project_2.controllers.utils;


import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class TermsAndConditionController {

    @GetMapping({"/terms-&-condidition", "/term" , "/terms" , "/condition" , "/conditions"})
    public String termsAndCondition(){



        return "terms-condition";
    }

}
