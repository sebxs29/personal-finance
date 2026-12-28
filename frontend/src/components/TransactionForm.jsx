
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
    <form onSubmit={handleSubmit} className={`rounded-2xl border bg-white/90 p-5 shadow-[0_16px_45px_-38px_rgba(18,36,58,0.35)] backdrop-blur-sm sm:p-6 ${editingTransaction ? 'border-amber-200' : 'border-slate-200/90'}`}>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className={`mb-1 text-xs font-semibold uppercase tracking-[0.16em] ${editingTransaction ? 'text-amber-600' : 'text-brand-700'}`}>
            {editingTransaction ? 'Modo edición' : 'Nueva entrada'}
          </p>
          <h2 className="text-xl font-semibold tracking-tight text-ink-950">
            {editingTransaction ? "Editar transacción" : "Nueva transacción"}
          </h2>
        </div>
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${editingTransaction ? 'bg-amber-50 text-amber-600' : 'bg-brand-100 text-brand-700'}`}>
          {editingTransaction ? (
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path d="m12.5 4.5 3 3m-9.75 9.25L3.5 17l.25-2.25L13.5 5l1.5 1.5l-9.25 9.25Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          )}
        </span>
      </div>

      {error && (
        <p role="alert" className="mb-5 rounded-xl border border-rose-200 bg-negative-50 px-3 py-2 text-sm text-negative-700">
          {error}
        </p>
      )}

      <div className="space-y-4">
        <div>
          <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-ink-700">Descripción</label>
          <input className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-ink-950 outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:ring-4 focus:ring-blue-100" id="description" type="text" value={description}
            onChange={(event) => {setDescription(event.target.value)}}
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="amount" className="mb-1.5 block text-sm font-medium text-ink-700">Monto</label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-2.5 text-sm text-slate-400">$</span>
              <input className="w-full rounded-xl border border-slate-200 bg-slate-50/80 py-2.5 pl-7 pr-3.5 text-sm text-ink-950 outline-none transition focus:border-brand-600 focus:bg-white focus:ring-4 focus:ring-blue-100" id="amount" type="number" value={amount}
                onChange={(event) => {setAmount(event.target.value)}}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="type" className="mb-1.5 block text-sm font-medium text-ink-700">Tipo</label>
            <select className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-ink-950 outline-none transition focus:border-brand-600 focus:bg-white focus:ring-4 focus:ring-blue-100" name="type" id="type" value={type}
              onChange={(event) => {setType(event.target.value)}}
            >
              <option value="INCOME">Ingreso</option>
              <option value="EXPENSE">Gasto</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-ink-700">Fecha</label>
          <input className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-ink-950 outline-none transition focus:border-brand-600 focus:bg-white focus:ring-4 focus:ring-blue-100" id="date" type="date" value={date}
            onChange={(event) => {setDate(event.target.value)}}
            required
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
        <button className="flex-1 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Guardando..." : editingTransaction ? "Actualizar" : "Guardar"}
        </button>
        {editingTransaction && (
          <button className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-ink-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60" type="button" onClick={handleCancelEdit} disabled={isSubmitting}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default TransactionForm