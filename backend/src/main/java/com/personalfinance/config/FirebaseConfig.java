package com.personalfinance.config;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.auth.FirebaseAuth;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.io.IOException;

// SPRING LEE AL ARRANCAR
@Configuration
public class FirebaseConfig {
    // INICIA LA CONEXION CON FIREBASE
    @Bean
    public FirebaseApp firebaseApp() throws IOException {

        // SI YA ESTABA INICIADO ,LO REUTILIZA
        if (!FirebaseApp.getApps().isEmpty()) {
            return FirebaseApp.getInstance();
        }

        // LEE LA CREDENCIAL DESDE GOOGLE_APPLICATION_CREDENTIALS
        FirebaseOptions options = FirebaseOptions.builder()
                .setCredentials(GoogleCredentials.getApplicationDefault())
                .build();

        return FirebaseApp.initializeApp(options);
    }

    // PARA VERIFICAR LOS TOKENS
    @Bean
    public FirebaseAuth firebaseAuth(FirebaseApp firebaseApp) {
        return FirebaseAuth.getInstance(firebaseApp);
    }
}
