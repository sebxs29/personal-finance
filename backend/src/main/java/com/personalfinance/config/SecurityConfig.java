package com.personalfinance.config;

import com.google.firebase.auth.FirebaseAuth;
import com.personalfinance.security.FirebaseAuthFilter;
import jakarta.servlet.DispatcherType;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http,  FirebaseAuth firebaseAuth) throws Exception {
        http
                // USAMOS CorsConfig
                .cors(Customizer.withDefaults())

                // DESHABILITAMOS CSRF porque no utlizamos autenticacion basada en cookies
                .csrf(AbstractHttpConfigurer::disable)

                // NO GUARDAMOS SESIONES HTPP, CADA PETICION TRAE SU TOKEN DE FIREBASE
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

                // USUARIO INVALIDO 401
                .exceptionHandling(errors ->
                        errors.authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)))

                .authorizeHttpRequests(auth -> auth
                        // LA PETICION PREVIA NO LLEVA TOKEN
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                        // MUESTRA LOS ERRORES
                        .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()

                        // EXIGE USUARIO
                        .anyRequest().authenticated()
                )

                // CONECTAMOS EL FILTRO
                .addFilterBefore(new FirebaseAuthFilter(firebaseAuth),
                        UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }
}
