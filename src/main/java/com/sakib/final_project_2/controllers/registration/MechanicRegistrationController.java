package com.sakib.final_project_2.controllers.registration;

import com.sakib.final_project_2.dto.DriverDto;
import com.sakib.final_project_2.dto.MechanicDto;
import com.sakib.final_project_2.utility.UploadFile;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.client.RestClient;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDate;
import java.util.List;

@Controller
public class MechanicRegistrationController {

    private final RestClient restClient;

    public MechanicRegistrationController(RestClient restClient) {
        this.restClient = restClient;
    }


    @GetMapping("/registration/mechanic-self-service")
    public String mechanicRegistration(Model model){

        model.addAttribute("mechanicDto" , new MechanicDto());

        return "/registration/mechanic-registration";
    }


    @PostMapping("/register/mechanic")
    public String registerMechanic(@ModelAttribute MechanicDto mechanicDto){

        if(!mechanicDto.getEmail().isEmpty()){
            System.out.println("Success");

            try {
                MultiValueMap<String, Object> body = mapMultiPartToString(mechanicDto);

                restClient.post()
                        .uri("/api/mechanic/register")
                        .contentType(MediaType.MULTIPART_FORM_DATA)
                        .body(body)
                        .retrieve()
                        .toBodilessEntity();

            } catch (Exception e) {
                e.printStackTrace();
                return "redirect:/registration/driver?error=true";
            }

            return "redirect:/login";
        } else{

            return "redirect:/registration/mechanic-registration";
        }
    }


    private MultiValueMap<String, Object> mapMultiPartToString(MechanicDto dto) throws IOException {

        UploadFile uploadFile = new UploadFile();
        MultiValueMap<String , Object> body = new LinkedMultiValueMap<>();

//        private String id;
//        private String email;
        body.add("email" , dto.getEmail());

//        private String phoneNumber;
        body.add("phoneNumber" , getValidPhoneNumber(dto.getPhoneNumber()));
//        private String password;
        body.add("password" , dto.getPassword());
//
//        private String confirmPassword;


//
//        private String firstName;
        body.add("firstName" , dto.getFirstName());

//        private String lastName;
        body.add("lastName" , dto.getLastName());

//        private LocalDate dateOfBirth;
        body.add("dateOfBirth" , dto.getDateOfBirth());

//        private String gender;
        body.add("gender" , dto.getGender());

//        private String nidNumber;
        body.add("nidNumber" , dto.getNidNumber());

//        private String currentAddress;
        body.add("currentAddress" , dto.getCurrentAddress());

//        private String city;
        body.add("city" , dto.getCity());

//        private String postalCode;
        body.add("postalCode" , dto.getPostalCode());

//        private Integer yearOfExperience;
        body.add("yearOfExperience" , dto.getYearOfExperience());

//        private String specialization;
        body.add("specialization" , dto.getSpecialization());

//        private List<String> vehicleType;
        body.add("vehicleType" , dto.getVehicleType());

//
//        private String grageName;
        body.add("grageName" , dto.getGrageName());

//        private String workshopAddress;
        body.add("workshopAddress" , dto.getWorkshopAddress());

//        private String serviceArea;
        body.add("serviceArea" , dto.getServiceArea());

//        private Double serviceRate;
        body.add("serviceRate" , dto.getServiceRate());

//        private Integer serviceRadius;
        body.add("serviceRadius" , dto.getServiceRadius());

//
//        private MultipartFile nidPhoto;
        body.add("nidPhoto" , uploadFile.saveFile(dto.getNidPhoto()));

//        private MultipartFile profilePhoto;
        body.add("profilePhoto" , uploadFile.saveFile(dto.getProfilePhoto()));

//        private MultipartFile tradeLicense;
        body.add("tradeLicense" , uploadFile.saveFile(dto.getTradeLicense()));

//        private MultipartFile professionalCertificate;
        body.add("professionalCertificate" , uploadFile.saveFile(dto.getProfessionalCertificate()));

//
//        private String bankAccountNumber;
        body.add("bankAccountNumber" , dto.getBankAccountNumber());

//        private String bankName;
        body.add("bankName" , dto.getBankName());

//        private String mobileBankingNumber;
        body.add("mobileBankingNumber" , dto.getMobileBankingNumber());

//
//        private Boolean isAvailableInEmergency;
        body.add("isAvailableInEmergency" , dto.getIsAvailableInEmergency());

//
//        private String role;
        body.add("role" , "MECHANIC");

//

        return body;
    }



    private String getValidPhoneNumber(String phoneNumber){

        if (phoneNumber.startsWith("+880")) {
            return "0" + phoneNumber.substring(4);
        }

        return phoneNumber;
    }

}
