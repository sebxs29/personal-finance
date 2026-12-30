package com.personalfinance.security;

import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthException;
import com.google.firebase.auth.FirebaseToken;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

public class FirebaseAuthFilter extends OncePerRequestFilter {

    // SERVICIO DE FIREBASE
    private final FirebaseAuth firebaseAuth;

    public FirebaseAuthFilter(FirebaseAuth firebaseAuth) {
        this.firebaseAuth = firebaseAuth;
    }

    // METODO QUE SE EJECUTA CUANDO LA PETICION PASA POR ESTE FILTRO
    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {

        // OBTENEMOS LA CABECERA: "Authorization: Bearer <token>"
        String header = request.getHeader(HttpHeaders.AUTHORIZATION);

        if (header != null && header.startsWith("Bearer ")) {
            try {
                // QUITA "Bearer " Y VERIFICA EL TOKEN CON FIREBASE
                FirebaseToken token = firebaseAuth.verifyIdToken(header.substring(7));

                // LE DICE A SPRING QUIEN ES EL USUARIO DE LA PETICION
                SecurityContext context = SecurityContextHolder.createEmptyContext();
                context.setAuthentication(
                        UsernamePasswordAuthenticationToken.authenticated(token, null, List.of())
                );
                SecurityContextHolder.setContext(context);
            } catch (FirebaseAuthException | IllegalArgumentException e) {
                // TOKEN FALSO EXPIRADO O VACIO, 401 Y NO SIGUE
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                return;
            }
        }
        filterChain.doFilter(request, response);
    }
}
