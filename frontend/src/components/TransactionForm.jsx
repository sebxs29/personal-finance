
import { useEffect, useState } from 'react'
import { createTransaction } from '../api/transactionApi'

// 8. HACER EL FORMULARIO (post)
const TransactionForm = ({ onTransactionCreated,
    editingTransaction,
    onTransactionUpdated,
    onCancelEdit
 }) => {


    const [description, setDescription] = useState("")

    const [amount, setAmount] = useState("")

    const [type, setType] = useState("EXPENSE")

    const [date, setDate] = useState("")
    const [error, setError] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        if (editingTransaction) {
            setDescription(editingTransaction.description)
            setAmount(editingTransaction.amount)
            setType(editingTransaction.type)
            setDate(editingTransaction.date)
        } else {
            resetForm()
        }
    }, [editingTransaction])


    const resetForm = () => {
        setDescription("")
        setAmount("")
        setType("EXPENSE")
        setDate("")
        setError("")
    }

    // Tiene que ser asincrona porque http no responde directamente
    const handleSubmit = async (event) => {
        
        // PARA QUE NO RECARGUE LA PAGINA
        event.preventDefault()

        try {
            setError("")
            setIsSubmitting(true)
            const transaction = {
                description: description,
                amount: Number(amount),
                type: type,
                date: date
            }

            if (editingTransaction) {
                const success = await onTransactionUpdated(transaction)

                if (success) {
                    resetForm()
                }
            } else {
                const createdTransaction = await createTransaction(transaction)

                onTransactionCreated(createdTransaction)
                resetForm()
            }

        } catch (requestError) {
            setError(`No se pudo crear la transacción: ${requestError.message}`)
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleCancelEdit = () => {
        resetForm()
        onCancelEdit()
    }

  return (
    <form onSubmit={handleSubmit} className={`rounded-2xl border bg-white p-5 shadow-sm sm:p-6 ${editingTransaction ? 'border-amber-200' : 'border-slate-200'}`}>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className={`mb-1 text-xs font-semibold uppercase tracking-[0.16em] ${editingTransaction ? 'text-amber-600' : 'text-[#3D65C4]'}`}>
            {editingTransaction ? 'Modo edición' : 'Nueva entrada'}
          </p>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            {editingTransaction ? "Editar transaccion" : "Nueva transacción"}
          </h2>
        </div>
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${editingTransaction ? 'bg-amber-50 text-amber-600' : 'bg-[#EAF0FF] text-[#3D65C4]'}`}>
          {editingTransaction ? '✎' : '+'}
        </span>
      </div>

      {error && (
        <p role="alert" className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      )}

      <div className="space-y-4">
        <div>
          <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-slate-700">Descripcion</label>
          <input className="w-full rounded-xl border border-slate-200 bg-[#F4F7FF] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#5882E8] focus:bg-white focus:ring-4 focus:ring-[#5882E8]/10" id="description" type="text" value={description}
            onChange={(event) => {setDescription(event.target.value)}}
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="amount" className="mb-1.5 block text-sm font-medium text-slate-700">Monto</label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-2.5 text-sm text-slate-400">$</span>
              <input className="w-full rounded-xl border border-slate-200 bg-[#F4F7FF] py-2.5 pl-7 pr-3.5 text-sm text-slate-900 outline-none transition focus:border-[#5882E8] focus:bg-white focus:ring-4 focus:ring-[#5882E8]/10" id="amount" type="number" value={amount}
                onChange={(event) => {setAmount(event.target.value)}}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="type" className="mb-1.5 block text-sm font-medium text-slate-700">Tipo</label>
            <select className="w-full rounded-xl border border-slate-200 bg-[#F4F7FF] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#5882E8] focus:bg-white focus:ring-4 focus:ring-[#5882E8]/10" name="type" id="type" value={type}
              onChange={(event) => {setType(event.target.value)}}
            >
              <option value="INCOME">Ingreso</option>
              <option value="EXPENSE">Gasto</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-slate-700">Fecha</label>
          <input className="w-full rounded-xl border border-slate-200 bg-[#F4F7FF] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#5882E8] focus:bg-white focus:ring-4 focus:ring-[#5882E8]/10" id="date" type="date" value={date}
            onChange={(event) => {setDate(event.target.value)}}
            required
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
        <button className="flex-1 rounded-xl bg-[#5882E8] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3D65C4] focus:outline-none focus:ring-4 focus:ring-[#5882E8]/20 disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Guardando..." : editingTransaction ? "Actualizar" : "Guardar"}
        </button>
        {editingTransaction && (
          <button className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200 disabled:cursor-not-allowed disabled:opacity-60" type="button" onClick={handleCancelEdit} disabled={isSubmitting}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default TransactionForm