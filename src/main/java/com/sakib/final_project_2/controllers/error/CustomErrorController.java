package com.sakib.final_project_2.controllers.error;


import jakarta.servlet.http.HttpServletRequest;
import org.springframework.boot.webmvc.error.ErrorController;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class CustomErrorController implements ErrorController {


    @RequestMapping("/error")
    public String error(HttpServletRequest httpServletRequest){

        Integer statusCode = (Integer) httpServletRequest.getAttribute("Javax.servlet.error.status_code");

        if(statusCode != null){

            if(statusCode == 400){
                return "redirect:/four-zero-zero";
            }

            if(statusCode == 500){
                return "redirect:/five-zero-zero";
            }

            if(statusCode == 401){
                return"redirect:/four-zero-one";
            }

            if(statusCode == 404){
                return "redirect:/four-zero-four";
            }

            if(statusCode == 403){
                return "redirect:/four-zero-three";
            }

        }
        return "/error/error";
    }

}
