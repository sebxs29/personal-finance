package com.personalfinance.repository;

// 3. CREAR EL REPOSITORIO

import com.personalfinance.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

// TRANSACTION porque trabaja con esa entidad
// Long porque es el ID de la transaccion
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
}
