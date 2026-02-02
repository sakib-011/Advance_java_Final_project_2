package com.sakib.final_project_2.securityConfiguration;


import com.sakib.final_project_2.services.JwtService;
import io.jsonwebtoken.Claims;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Component
public class JwtAuthenticationProvider extends OncePerRequestFilter {

    private final JwtService jwtService;

    public JwtAuthenticationProvider(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {

        Cookie[] cookies = request.getCookies();
        String token = null;

        if(cookies != null){
            for(Cookie cookie : cookies){
                if(cookie.getName().equals("my-token")){
                    token = cookie.getValue();
                }
            }
        }




       if(token == null){
           SecurityContextHolder.clearContext();
           filterChain.doFilter(request, response);
           return;
       }

        if(jwtService.isTokenExpired(token)){
            SecurityContextHolder.clearContext();
            filterChain.doFilter(request, response);
            return;
        }

       Claims claims = jwtService.parseToken(token);
       if(claims != null){

           String username = jwtService.getUsername(token);
           List<String> roles = jwtService.getRoles(token);

           List<SimpleGrantedAuthority> authorityList = new ArrayList<>();
           for(String role  : roles){
               authorityList.add(new SimpleGrantedAuthority("ROLE_" + role));
           }
           Authentication authentication = new UsernamePasswordAuthenticationToken(username , null , authorityList);
           SecurityContextHolder.getContext().setAuthentication(authentication);
       }


    filterChain.doFilter(request , response);
    }
}
