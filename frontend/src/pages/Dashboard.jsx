import { useEffect, useState } from 'react'
import TransactionForm from '../components/TransactionForm'
import TransactionList from '../components/TransactionList'
import {
  deleteTransaction,
  getAllTransactions,
  updateTransaction
} from '../api/transactionApi'
import { useAuth } from '../hooks/useAuth.js'

const Dashboard = () => {

  const { logout } = useAuth()

  const [transactions, setTransactions] = useState([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState('')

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

  const handleLogout = async () => {
    try {
      setLogoutError('')
      setIsLoggingOut(true)
      await logout()
    } catch (logoutRequestError) {
      setLogoutError(`No se pudo cerrar sesión: ${logoutRequestError.message}`)
    } finally {
      setIsLoggingOut(false)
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
    <main className="min-h-screen bg-canvas px-4 py-7 text-ink-950 sm:px-6 sm:py-9 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-3 border-b border-slate-200/80 pb-6 sm:mb-9 sm:flex-row sm:items-center sm:justify-between sm:pb-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-700 text-sm font-bold tracking-tight text-white">
              PF
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
                Finanzas personales
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
                Personal Finance
              </h1>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-6 text-ink-700 sm:text-right">
            Controla tus ingresos y gastos para tomar mejores decisiones con tu dinero.
          </p>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              aria-busy={isLoggingOut}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-ink-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoggingOut && (
                <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-brand-100 border-t-brand-700" />
              )}
              {isLoggingOut ? 'Cerrando sesión...' : 'Cerrar sesión'}
            </button>
            {logoutError && <p role="alert" className="text-sm font-medium text-negative-700">{logoutError}</p>}
          </div>
        </header>

        <section aria-label="Resumen financiero" className="mb-8 grid grid-cols-2 items-stretch gap-3 sm:gap-4 md:grid-cols-4">
          {isLoading ? (
            <>
              <div aria-hidden="true" className="col-span-2 min-h-36 animate-pulse rounded-2xl bg-ink-950 p-5 sm:p-6 md:col-span-2">
                <div className="h-4 w-28 rounded bg-white/20" />
                <div className="mt-5 h-9 w-40 rounded bg-white/20" />
                <div className="mt-3 h-3 w-32 rounded bg-white/10" />
              </div>
              {[0, 1].map((item) => (
                <div key={item} aria-hidden="true" className="min-h-36 animate-pulse rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="h-4 w-16 rounded bg-slate-200" />
                    <div className="h-9 w-9 rounded-xl bg-slate-100" />
                  </div>
                  <div className="mt-5 h-6 w-28 rounded bg-slate-200" />
                  <div className="mt-3 h-3 w-24 rounded bg-slate-100" />
                </div>
              ))}
            </>
          ) : (
            <>
              <div className="relative col-span-2 overflow-hidden rounded-2xl bg-ink-950 p-5 text-white sm:p-6 md:col-span-2">
                <div aria-hidden="true" className="absolute -right-12 -top-16 h-48 w-48 rounded-full border border-white/10" />
                <div aria-hidden="true" className="absolute -right-5 -top-9 h-32 w-32 rounded-full border border-white/10" />
                <p className="relative text-sm font-medium text-blue-100/80">Balance total</p>
                <p className="relative mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  ${balance.toFixed(2)}
                </p>
                <p className="relative mt-2 text-xs text-blue-100/70">Tu balance actual</p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-slate-300 sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-ink-700">Ingresos</p>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-positive-50 text-positive-700">
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                      <path d="M4.5 13.5 9 9l2.5 2.5 4-5M11.5 6.5h4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
                <p className="mt-4 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">${totalIncome.toFixed(2)}</p>
                <p className="mt-2 text-xs text-slate-500">Total recibido</p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-slate-300 sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-ink-700">Gastos</p>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-negative-50 text-negative-700">
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                      <path d="M4.5 6.5 9 11l2.5-2.5 4 5M11.5 13.5h4v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
                <p className="mt-4 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">${totalExpenses.toFixed(2)}</p>
                <p className="mt-2 text-xs text-slate-500">Total gastado</p>
              </div>
            </>
          )}
        </section>

        <div className="grid gap-8 lg:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.4fr)] lg:items-start">
          <TransactionForm
            key={editingTransaction?.id ?? "new"}
            onTransactionCreated={handleTransactionCreated}
            editingTransaction={editingTransaction}
            onTransactionUpdated={handleTransactionUpdated}
            onCancelEdit={() => setEditingTransaction(null)}
          />

          <section aria-labelledby="transactions-heading">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <h2 id="transactions-heading" className="text-xl font-semibold tracking-tight text-ink-950">
                  Transacciones
                </h2>
                <p className="mt-1 text-sm text-ink-700">Tu actividad financiera reciente</p>
              </div>
              {isLoading ? (
                <span aria-hidden="true" className="h-6 w-20 animate-pulse rounded-full bg-slate-200" />
              ) : (
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                  {transactions.length} {transactions.length === 1 ? 'registro' : 'registros'}
                </span>
              )}
            </div>

            {isLoading && (
              <div role="status" aria-label="Cargando transacciones" className="space-y-3">
                {[0, 1, 2].map((item) => (
                  <div key={item} aria-hidden="true" className="flex animate-pulse items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5">
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <div className="h-10 w-10 shrink-0 rounded-xl bg-slate-100" />
                      <div className="min-w-0 flex-1">
                        <div className="h-4 w-2/3 max-w-48 rounded bg-slate-200" />
                        <div className="mt-2 h-3 w-28 rounded bg-slate-100" />
                      </div>
                    </div>
                    <div className="h-5 w-20 rounded bg-slate-200" />
                  </div>
                ))}
              </div>
            )}

            {error && (
              <p role="alert" className="mb-4 rounded-xl border border-rose-200 bg-negative-50 px-4 py-3 text-sm font-medium text-negative-700">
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

export default Dashboard