
// 7. CONEXION CON EL BACKEND

// OBTENER TODAS LAS TRANSACCIONES
export async function getAllTransactions() {
    
    const response = await fetch("http://localhost:8080/api/transactions")

    return response.json()

}

// CREAR UNA TRANSACCION
export async function createTransaction(transaction) {

    const response = await fetch("http://localhost:8080/api/transactions", {
        method: "POST",
        headers: {"Content-Type": "application/json"},

        body: JSON.stringify(transaction)
    })

    return response.json()
}