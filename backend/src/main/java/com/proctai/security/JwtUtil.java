package com.proctai.security;
import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import java.security.Key;
import java.util.*;
import java.util.function.Function;
@Component
public class JwtUtil {
    @Value("${jwt.secret}") private String secret;
    @Value("${jwt.expiration-ms}") private long expiryMs;
    public String generateToken(UserDetails ud, String role, Long userId) {
        Map<String,Object> c = new HashMap<>(); c.put("role",role); c.put("userId",userId);
        return Jwts.builder().setClaims(c).setSubject(ud.getUsername())
            .setIssuedAt(new Date()).setExpiration(new Date(System.currentTimeMillis()+expiryMs))
            .signWith(key(), SignatureAlgorithm.HS256).compact();
    }
    public String extractUsername(String t) { return extractClaim(t, Claims::getSubject); }
    public Long extractUserId(String t) { Object id=extractAllClaims(t).get("userId"); return id instanceof Integer?((Integer)id).longValue():(Long)id; }
    public boolean isTokenValid(String t, UserDetails ud) { return extractUsername(t).equals(ud.getUsername())&&!isExpired(t); }
    private boolean isExpired(String t) { return extractClaim(t,Claims::getExpiration).before(new Date()); }
    public <T> T extractClaim(String t, Function<Claims,T> fn) { return fn.apply(extractAllClaims(t)); }
    private Claims extractAllClaims(String t) { return Jwts.parserBuilder().setSigningKey(key()).build().parseClaimsJws(t).getBody(); }
    private Key key() { return Keys.hmacShaKeyFor(secret.getBytes()); }
}
