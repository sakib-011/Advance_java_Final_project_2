package com.sakib.final_project_2.controllers.registration;

import com.sakib.final_project_2.dto.DriverDto;
import com.sakib.final_project_2.utility.UploadFile;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.client.RestClient;

import java.io.File;
import java.io.IOException;

@Controller
public class DriverRegistrationController {

    private final RestClient restClient;

    public DriverRegistrationController(RestClient restClient) {
        this.restClient = restClient;
    }

    @GetMapping("/registration/driver")
    public String driverRegistration(Model model) {
        model.addAttribute("driverDto", new DriverDto());
        return "registration/driver-registration";
    }

    @PostMapping(value = "/register/driver", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public String registerDriver(
            @ModelAttribute DriverDto driverDto,
            HttpServletRequest request
    ) {

        if (driverDto.getRole() == null) {
            driverDto.setRole("DRIVER");
        }

        try {
            MultiValueMap<String, Object> body = mapMultiPartToString(driverDto);

            restClient.post()
                    .uri("/api/vehicle-driver/register")
                    .contentType(MediaType.MULTIPART_FORM_DATA)
                    .body(body)
                    .retrieve()
                    .toBodilessEntity();

        } catch (Exception e) {
            e.printStackTrace();
            return "redirect:/registration/driver?error=true";
        }

        return "redirect:/login?success=true&type=driver";
    }

    private MultiValueMap<String, Object> mapMultiPartToString(DriverDto dto) throws IOException {

        UploadFile uploadFile = new UploadFile();
        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();

        body.add("firstName", dto.getFirstName());
        body.add("lastName", dto.getLastName());
        body.add("email", dto.getEmail());
        body.add("phoneNumber", getValidPhoneNumber(dto.getPhoneNumber()));
        body.add("password", dto.getPassword());

        body.add("dateOfBirth", dto.getDateOfBirth().toString());
        body.add("address", dto.getAddress());
        body.add("city", dto.getCity());
        body.add("state", dto.getState());
        body.add("country", dto.getCountry());
        body.add("zipCode", dto.getZipCode());

        body.add("emergencyContactName", dto.getEmergencyContactName());
        body.add("emergencyContactNumber", dto.getEmergencyContactNumber());


        System.out.println("Date of Birth : " + dto.getDateOfBirth());

        body.add("drivingLicence", dto.getDrivingLicence());
        body.add("drivingLicenceIssueDate", dto.getDrivingLicenceIssueDate().toString());
        body.add("drivingLicenceExpiryDate", dto.getDrivingLicenceExpiryDate().toString());
        body.add("licenceType", dto.getLicenceType());
        body.add("issuingAuthority", dto.getIssuingAuthority());
        body.add("yearOfDriving", dto.getYearOfDriving());

        body.add("drivingLicenceFrontImageName", uploadFile.saveFile(dto.getDrivingLicenceFront()));
        body.add("drivingLicenceBackImageName", uploadFile.saveFile(dto.getDrivingLicenceBack()));
        body.add("profileImageName", uploadFile.saveFile(dto.getProfileImage()));
        body.add("nidOrPassportName", uploadFile.saveFile(dto.getNidOrPassport()));

        body.add("role", dto.getRole());
        body.add("preReferenceServiceCenter", dto.getPreReferenceServiceCenter());

        return body;
    }


    private String getValidPhoneNumber(String phoneNumber){

            if (phoneNumber.startsWith("+880")) {
                return "0" + phoneNumber.substring(4);
            }

            return phoneNumber;
        }


}
