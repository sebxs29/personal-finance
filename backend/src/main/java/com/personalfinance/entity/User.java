package com.personalfinance.entity;

import jakarta.persistence.*;

import java.time.Instant;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // IDENIFICADOR DE FIREBASE, OBLIGATORIO, SIN REPETIDOS
    @Column(name = "firebase_uid", nullable = false, unique = true)
    private String firebaseUid;

    @Column(nullable = false)
    private String email;

    // PUEDE QUEDAR VACIO
    @Column(name = "display_name")
    private String displayName;

    // FECHA DE CREACION
    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    protected User() {

    }

    public User(String firebaseUid, String email, String displayName) {
        this.firebaseUid = firebaseUid;
        this.email = email;
        this.displayName = displayName;
    }

    // FECHA AUTOMATICA ANTES DE GUARDAR POR PRIMERA VEZ
    @PrePersist
    void onCreate() {
        createdAt = Instant.now();
    }

    // GETTERS

    public Long getId() {
        return id;
    }

    public String getFirebaseUid() {
        return firebaseUid;
    }

    public String getEmail() {
        return email;
    }

    public String getDisplayName() {
        return displayName;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    // SETTERS
    // SOLO SE PUEDE CAMBIAR EL CORREO Y EL NOMBRE

    public void setEmail(String email) {
        this.email = email;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
    }
}
