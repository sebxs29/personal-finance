
import { useState } from 'react'
import { createTransaction } from '../api/transactionApi'

// 8. HACER EL FORMULARIO
const TransactionForm = () => {


    const [description, setDescription] = useState("")

    const [amount, setAmount] = useState("")

    const [type, setType] = useState("EXPENSE")

    const [date, setDate] = useState("")

    // Tiene que ser asincrona porque http no responde directamente
    const handleSubmit = async (event) => {
        
        // PARA QUE NO RECARGUE LA PAGINA
        event.preventDefault()

        const transaction = {
            description: description,
            amount: Number(amount),
            type: type,
            date: date
        }

        const response = await createTransaction(transaction)

        console.log(response)
    }

  return (
    <>
        <h2>Nueva Transaccion</h2>

        <form onSubmit={handleSubmit}>

            <div>
                <label htmlFor="description">Descripcion</label>
                <input id="description" type="text" value={description}
                    onChange={(event) => {setDescription(event.target.value)}} 
                />
            </div>

            <div>
                <label htmlFor="amount">Monto</label>
                <input id="amount" type="number" value={amount}
                    onChange={(event) => {setAmount(event.target.value)}}
                />
            </div>

            <div>
                <label htmlFor="type">Tipo</label>
                <select name="type" id="type" value={type}
                    onChange={(event) => {setType(event.target.value)}}
                >
                    <option value="INCOME">INCOME</option>
                    <option value="EXPENSE">EXPENSE</option>
                </select>
            </div>

            <div>
                <label htmlFor="date">Date</label>
                <input id="date" type="date" value={date}
                    onChange={(event) => {setDate(event.target.value)}}
                />
            </div>

            <button type='submit'>Crear transaccion</button>
        </form>
    </>
  )
}

export default TransactionForm