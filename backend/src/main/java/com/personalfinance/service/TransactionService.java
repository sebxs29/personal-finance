package com.personalfinance.service;

// 4. CREAR EL SERVICIO

import com.personalfinance.entity.Transaction;
import com.personalfinance.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

// LOGICA DE NEGOCIOS
@Service
public class TransactionService {

    // REFERENCIA AL REPOSITORIO
    private final TransactionRepository transactionRepository;

    public TransactionService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    // OBTENER TODAS LAS TRANSACCIONES
    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }

    // OBTENER UNA TRANSACCION POR ID
    public Optional<Transaction> getTransactionById(Long id) {
        return transactionRepository.findById(id);
    }

    // CREAR UNA TRANSACCION
    public Transaction createTransaction(Transaction transaction) {
        return transactionRepository.save(transaction);
    }

    // ACTUALIZAR UNA TRANSACCION
    public Transaction updateTransaction(Long id, Transaction transaction) {

        Transaction existingTransaction = transactionRepository.findById(id).orElseThrow(() -> new RuntimeException("Transaccion no encontrada"));

        transaction.setId(existingTransaction.getId());

        return transactionRepository.save(transaction);
    }

    // ELIMINAR UNA TRANSACCION
    public void deleteTransaction(Long id) {

        transactionRepository.findById(id).orElseThrow(() -> new RuntimeException("Transaccion no encontrada"));
        transactionRepository.deleteById(id);
    }
}
