
const API_URL = `${import.meta.env.VITE_API_URL}/api/transactions`

// PROCESA LA RESPUESTA HTTP, DEVUELVE SU CONTENIDO Y MANERA ERRORES
async function parseResponse(response) {
    const contentType = response.headers.get("content-type") || ""
    const body = contentType.includes("application/json")
        ? await response.json()
        : await response.text()

    if (!response.ok) {
        const message = typeof body === "string" ? body : body.message
        throw new Error(message || `La petición falló (${response.status})`)
    }

    return body
}

export async function getAllTransactions() {
    const response = await fetch(API_URL)
    return parseResponse(response)
}

export async function createTransaction(transaction) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(transaction)
    })

    return parseResponse(response)
}

export async function deleteTransaction(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })

    return parseResponse(response)
}

export async function updateTransaction(id, transaction) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(transaction)
    })

    return parseResponse(response)
}