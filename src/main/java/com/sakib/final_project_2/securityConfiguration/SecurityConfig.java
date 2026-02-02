package com.sakib.final_project_2.securityConfiguration;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.HttpBasicDsl;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {


    @Bean
    public SecurityFilterChain filterChain(HttpSecurity httpSecurity, JwtAuthenticationProvider jwtAuthenticationProvider) throws Exception{

        httpSecurity
                .csrf(csrf-> csrf.disable())
                .sessionManagement(se-> se.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(req->
                req
                        .requestMatchers("/" , "/login" ,"/login/user" , "/terms" , "/term" ,"/terms-&-condidition" , "/registration/**" , "/api/**").permitAll()
                        .requestMatchers("/vehicle-owner/**").hasRole("VEHICLE_OWNER")
                        .requestMatchers("/driver/**").hasRole("DRIVER")
                        .requestMatchers("/service-center/**").hasRole("SERVICE_CENTER")
                        .requestMatchers("/mechanic/**").hasRole("MECHANIC")
                        .anyRequest().permitAll())
                .addFilterBefore(jwtAuthenticationProvider , UsernamePasswordAuthenticationFilter.class);

        httpSecurity.formLogin(lf->
        lf.loginPage("/login"));




      return httpSecurity.build();
    }


    @Bean
    public UserDetailsService userDetailsService(){
        return username -> User.withUsername(username).password(" ").build();
    }





}
