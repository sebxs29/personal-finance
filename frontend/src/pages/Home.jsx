import { useEffect, useState } from 'react'
import TransactionForm from '../components/TransactionForm'
import TransactionList from '../components/TransactionList'
import {
  deleteTransaction,
  getAllTransactions,
  updateTransaction
} from '../api/transactionApi'

const Home = () => {
  const [transactions, setTransactions] = useState([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [editingTransaction, setEditingTransaction] = useState(null)

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        setError('')
        const data = await getAllTransactions()
        setTransactions(data)
      } catch (requestError) {
        setError(
          `No se pudieron cargar las transacciones: ${requestError.message}`
        )
      } finally {
        setIsLoading(false)
      }
    }

    loadTransactions()
  }, [])

  const handleTransactionCreated = (newTransaction) => {
    setTransactions((currentTransactions) => [
      ...currentTransactions,
      newTransaction
    ])
  }

  const handleTransactionDeleted = async (id) => {
    try {
      setError('')
      await deleteTransaction(id)

      setTransactions((currentTransactions) =>
        currentTransactions.filter(
          (transaction) => transaction.id !== id
        )
      )
    } catch (requestError) {
      setError(
        `No se pudo eliminar la transacción: ${requestError.message}`
      )
    }
  }

  const handleEditTransaction = (transaction) => {
    setError('')
    setEditingTransaction(transaction)
  }

  const handleTransactionUpdated = async (updatedData) => {
    try {
      setError('')

      const response = await updateTransaction(
        editingTransaction.id,
        updatedData
      )

      setTransactions((currentTransactions) =>
        currentTransactions.map((transaction) =>
          transaction.id === editingTransaction.id
            ? response
            : transaction
        )
      )

      setEditingTransaction(null)
      return true
    } catch (requestError) {
      setError(
        `No se pudo actualizar la transacción: ${requestError.message}`
      )
      return false
    }

  }

    const totalIncome = transactions.filter((transaction) =>
      transaction.type === 'INCOME').reduce((total, transacion) =>
      total + (Number(transacion.amount) || 0), 0)

    const totalExpenses = transactions.filter((transacion) =>
      transacion.type === 'EXPENSE').reduce((total, transacion) =>
      total + (Number(transacion.amount || 0)), 0)

    const balance = totalIncome - totalExpenses

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-2 sm:mb-10">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3D65C4] text-lg font-bold text-white shadow-sm shadow-[#3D65C4]/20">
              PF
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#3D65C4]">
                Finanzas personales
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Personal Finance
              </h1>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
            Controla tus ingresos y gastos para tomar mejores decisiones con tu dinero.
          </p>
        </header>

        <section aria-label="Resumen financiero" className="mb-8 grid grid-cols-2 items-stretch gap-4 md:grid-cols-4">
          <div className="relative col-span-2 overflow-hidden rounded-2xl bg-[#5882E8] p-6 text-white shadow-lg shadow-[#3D65C4]/10 md:col-span-2">
            <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10" />
            <p className="relative text-sm font-medium text-[#EAF0FF]">Balance total</p>
            <p className="relative mt-3 text-3xl font-bold tracking-tight">
              ${balance.toFixed(2)}
            </p>
            <p className="relative mt-2 text-xs text-[#EAF0FF]">Tu balance actual</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Ingresos</p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-lg text-emerald-700">↗</span>
            </div>
            <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">${totalIncome.toFixed(2)}</p>
            <p className="mt-2 text-xs text-slate-400">Total recibido</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Gastos</p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-lg text-rose-600">↘</span>
            </div>
            <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">${totalExpenses.toFixed(2)}</p>
            <p className="mt-2 text-xs text-slate-400">Total gastado</p>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.4fr)] lg:items-start">
          <TransactionForm
            onTransactionCreated={handleTransactionCreated}
            editingTransaction={editingTransaction}
            onTransactionUpdated={handleTransactionUpdated}
            onCancelEdit={() => setEditingTransaction(null)}
          />

          <section aria-labelledby="transactions-heading">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <h2 id="transactions-heading" className="text-xl font-bold tracking-tight text-slate-900">
                  Transacciones
                </h2>
                <p className="mt-1 text-sm text-slate-500">Tu actividad financiera reciente</p>
              </div>
              <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
                {transactions.length} {transactions.length === 1 ? 'registro' : 'registros'}
              </span>
            </div>

            {isLoading && (
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-[#5882E8]" />
                Cargando transacciones...
              </div>
            )}

            {error && (
              <p role="alert" className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                {error}
              </p>
            )}

            {!isLoading && (
              <TransactionList
                transactions={transactions}
                onTransactionDeleted={handleTransactionDeleted}
                onEditTransaction={handleEditTransaction}
              />
            )}
          </section>
        </div>
      </div>
    </main>
  )
}

export default Home