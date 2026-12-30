package com.personalfinance.service;

import com.google.firebase.auth.FirebaseToken;
import com.personalfinance.entity.User;
import com.personalfinance.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

// LOGICA DE NEGOCIOS
@Service
public class UserService {

    // REFERENCIA AL REPOSITORIO
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // CREA EL USUARIO O ACTUALIZA SUS DATOS
    // GESTIONA UNA TRANSACCION
    @Transactional
    public User sync(FirebaseToken token) {

        // BUSCA POR EL UID
        User user = userRepository.findByFirebaseUid(token.getUid())
                .orElseGet(() -> new User(token.getUid(), token.getEmail(), token.getName()));

        user.setEmail(token.getEmail());

        // SI EL TOKEN NO TRAE NOMBRE, CONSERVA EL QUE YA HABIA
        if (token.getName() != null) {
            user.setDisplayName(token.getName());
        }

        return userRepository.save(user);
    }

}
