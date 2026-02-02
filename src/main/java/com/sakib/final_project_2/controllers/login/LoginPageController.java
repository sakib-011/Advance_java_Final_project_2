package com.sakib.final_project_2.controllers.login;

import com.sakib.final_project_2.dto.UserDto;
import com.sakib.final_project_2.services.JwtService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.client.RestClient;

import java.util.List;

@Controller
public class LoginPageController {

    private final RestClient restClient;
    private final JwtService jwtService;

    public LoginPageController(RestClient restClient, JwtService jwtService) {
        this.restClient = restClient;
        this.jwtService = jwtService;
    }

    @GetMapping({"/login" , "/"})
    public String loginPage(Model model){

        model.addAttribute("userDto" , new UserDto());

        return "login-page";
    }


    @PostMapping("/login/user")
    public String login(
            @ModelAttribute UserDto userDto,
            HttpServletResponse response,
            HttpServletRequest request,
            Model model
    ) {

        try {
            String token = restClient.post()
                    .uri("/login/validate-user")
                    .body(userDto)
                    .exchange((req, res) -> {

                        if (res.getStatusCode().value() == 401) {
                            return null;
                        }

                        return res.bodyTo(String.class);
                    });

            if (token == null) {
                model.addAttribute("alertMessage", "Invalid Username or Password");
                model.addAttribute("alertType" , "error");
                return "login-page";
            }

            Cookie cookie = new Cookie("my-token", token);
            cookie.setHttpOnly(true);
            cookie.setPath("/");
            cookie.setMaxAge(30 * 60);
            response.addCookie(cookie);

            List<String> roles = jwtService.getRoles(token);

            if (roles.contains("DRIVER")) return "redirect:/driver/dashboard";
            if (roles.contains("VEHICLE_OWNER")) return "redirect:/vehicle-owner/dashboard";
            if (roles.contains("SERVICE_CENTER")) return "redirect:/service-center/dashboard";
            if (roles.contains("MECHANIC")) return "redirect:/mechanic/dashboard";

        } catch (Exception e) {
            model.addAttribute("alertMessage", "Server unavailable");
            model.addAttribute("alertType" , "error");
            return "login-page";
        }

        return "login-page";
    }


    @PostMapping("/logout")
    public String logout(HttpServletResponse httpServletResponse){

        Cookie cookie = new Cookie("my-token", null);
        cookie.setMaxAge(0);
        cookie.setPath("/");
        cookie.setHttpOnly(true);

        httpServletResponse.addCookie(cookie);

        return "redirect:/login";
    }

}
