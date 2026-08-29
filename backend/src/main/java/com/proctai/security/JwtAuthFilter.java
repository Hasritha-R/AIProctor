package com.proctai.security;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.*;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;
@Component @RequiredArgsConstructor
public class JwtAuthFilter extends OncePerRequestFilter {
    private final JwtUtil jwtUtil;
    private final UserDetailsService userDetailsService;
    @Override protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain) throws ServletException, IOException {
        String h=req.getHeader("Authorization");
        if(h==null||!h.startsWith("Bearer ")){chain.doFilter(req,res);return;}
        String token=h.substring(7); String username;
        try{username=jwtUtil.extractUsername(token);}catch(Exception e){chain.doFilter(req,res);return;}
        if(username!=null&&SecurityContextHolder.getContext().getAuthentication()==null){
            UserDetails ud=userDetailsService.loadUserByUsername(username);
            if(jwtUtil.isTokenValid(token,ud)){
                var auth=new UsernamePasswordAuthenticationToken(ud,null,ud.getAuthorities());
                auth.setDetails(new WebAuthenticationDetailsSource().buildDetails(req));
                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        }
        chain.doFilter(req,res);
    }
}
