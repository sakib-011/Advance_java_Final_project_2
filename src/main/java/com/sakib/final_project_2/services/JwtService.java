package com.sakib.final_project_2.services;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;
import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.List;

@Service
public class JwtService {

    private static final String JWT_SECRET =
            "adkslfj_dksfjasdl_dkfjadlsk_klfjasdf_kfdjals_ldfkjal_fklaas";


    private static final long JWT_EXPIRATION_MS = 30 * 60 * 1000;

    private final SecretKey secretKey =
            Keys.hmacShaKeyFor(JWT_SECRET.getBytes(StandardCharsets.UTF_8));


    public Claims parseToken(String token) {
        return Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }


    public String getUsername(String token) {
        return parseToken(token).getSubject();
    }

    public List<String> getRoles(String token) {
        return parseToken(token).get("roles", List.class);
    }

    public String getUserId(String token){
        return parseToken(token).get("userId" , String.class);
    }

    public boolean isTokenExpired(String token) {
        return parseToken(token).getExpiration().before(new Date());
    }


}
