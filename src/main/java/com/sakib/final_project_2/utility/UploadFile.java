package com.sakib.final_project_2.utility;


import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

public class UploadFile {

    public String saveFile(MultipartFile multipartFile) throws IOException{

        if(multipartFile == null){
            return " ";
        }

        String UPLOAD_DIR = "uploads/";
        Path uploadPath = Paths.get(UPLOAD_DIR);
        if(!Files.exists(uploadPath)){
            Files.createDirectory(uploadPath);
        }


        String originalName = multipartFile.getOriginalFilename();
        String fileName = UUID.randomUUID() + "_" + originalName;

        Path filePath = uploadPath.resolve(fileName);
        Files.copy(multipartFile.getInputStream() , filePath , StandardCopyOption.REPLACE_EXISTING);


        System.out.println("File Name : " + fileName);
        System.out.println("File Path : " + filePath);
        System.out.println();
        return fileName;
    }

}
