package com.sakib.final_project_2.controllers.registration;

import com.sakib.final_project_2.dto.DriverDto;
import com.sakib.final_project_2.dto.ServiceCenterDto;
import com.sakib.final_project_2.utility.UploadFile;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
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
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Controller
public class ServiceCenterRegistrationController {

    private final RestClient restClient;

    public ServiceCenterRegistrationController(RestClient restClient) {
        this.restClient = restClient;
    }

    @GetMapping("/registration/service-center")
    public String serviceCenterRegistration(Model model){


        model.addAttribute("serviceCenterDto" , new ServiceCenterDto());
        return "/registration/service-center-registration";
    }


    @PostMapping("/registration/service-center")
    public String registerServiceCenter(@ModelAttribute ServiceCenterDto serviceCenterDto ){

        if(serviceCenterDto != null){
            System.out.println("Success");
            System.out.println("Business Name : " + serviceCenterDto.getBusinessName());
            for(String service : serviceCenterDto.getServicesOffered()){
                System.out.print(service + " ");
            }

            try{
                MultiValueMap<String, Object> body = mapMultiPartToString(serviceCenterDto);

                restClient.post()
                        .uri("/api/service-center/register")
                        .contentType(MediaType.MULTIPART_FORM_DATA)
                        .body(body)
                        .retrieve()
                        .toBodilessEntity();

            } catch (IOException e) {
                e.printStackTrace();
                return "redirect:/registration/service-center?error=true";
            }

        }
        return "redirect:/login?success=true&type=service-center";
    }



    private MultiValueMap<String, Object> mapMultiPartToString(ServiceCenterDto dto) throws IOException {

        UploadFile uploadFile = new UploadFile();
        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();


//        private String id;

//        private String businessName;
        body.add("businessName" , dto.getBusinessName());

//        private String ownerName;
        body.add("ownerName" , dto.getOwnerName());

//        private String businessType;
        body.add("businessType" , dto.getBusinessType());

//        private String email;
        body.add("email" , dto.getEmail());

//        private String phoneNumber;
        body.add("phoneNumber" , getValidPhoneNumber(dto.getPhoneNumber()));
//
//        private String role;
        body.add("role" , "SERVICE_CENTER");
//
//        private String fullAddress;
        body.add("fullAddress" , dto.getFullAddress());

//        private String city;
        body.add("city" , dto.getCity());

//        private String state;
        body.add("state" , dto.getState());

//        private String zipCode;
        body.add("zipCode" , dto.getZipCode());

//
//        private Integer yearOfBusiness;
        body.add("yearOfBusiness" , dto.getYearOfBusiness());

//
//        private Integer numberOfEmployees;
        body.add("numberOfEmployees" , dto.getNumberOfEmployees());

//
//        private String password;
        body.add("password" , dto.getPassword());


//        private List<String> servicesOffered;
        body.add("servicesOffered" , dto.getServicesOffered());

//        private List<String> workingDays;
        body.add("workingDays" , dto.getWorkingDays());

//
//        private LocalTime openingTime;
        body.add("timeOpening" , dto.getOpeningTime());

//        private LocalTime closingTime;
        body.add("timeClosing" , dto.getClosingTime());

//
//        private String businessLicenseNumber;
        body.add("businessLicenseNumber" , dto.getBusinessLicenseNumber());

//        private String taxNumber;
        body.add("taxNumber" , dto.getTaxNumber());

//
//        private MultipartFile businessLicenseDocument;
        body.add("businessLicenseDocumentName" , uploadFile.saveFile(dto.getBusinessLicenseDocument()));

//        private MultipartFile gstCertificate;
        body.add("gstCertificateName" , uploadFile.saveFile(dto.getGstCertificate()));


//        private MultipartFile shopPhoto;
        body.add("shopPhotoName" , uploadFile.saveFile(dto.getShopPhoto()));

//
//        private String bankAccountHolderName;
        body.add("bankAccountHolderName" , dto.getBankAccountHolderName());

//        private String bankName;
        body.add("bankName" , dto.getBankName());

//        private String branchName;
        body.add("branchName" , dto.getBranchName());

//        private String accountNumber;
        body.add("accountNumber" , dto.getAccountNumber());

//        private String ifscNumber;
        body.add("accountNumber" , dto.getIfscNumber());

//        private String mobileBankingNumber;
        body.add("mobileBankingNumber" , dto.getMobileBankingNumber());


        return body;

    }


    private String getValidPhoneNumber(String phoneNumber){

        if (phoneNumber.startsWith("+880")) {
            return "0" + phoneNumber.substring(4);
        }

        return phoneNumber;
    }

}
