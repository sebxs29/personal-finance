const TransactionList = ({
  transactions,
  onTransactionDeleted,
  onEditTransaction
}) => {
  return (
    <div className="space-y-3">
      {transactions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 px-6 py-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-brand-700">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5">
              <path d="M5 4.5h10v12H5v-12Zm2.5 3h5m-5 3h5m-5 3h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 className="mt-4 font-semibold text-ink-950">Aún no hay transacciones</h3>
          <p className="mx-auto mt-1 max-w-xs text-sm leading-6 text-slate-500">
            Registra tu primer ingreso o gasto para comenzar a organizar tus finanzas.
          </p>
        </div>
      ) : (
        transactions.map((transaction) => {
          const isIncome = transaction.type === 'INCOME'

          return (
            <article key={transaction.id} className="rounded-2xl border border-slate-200/90 bg-white p-4 transition-colors hover:border-slate-300 sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${isIncome ? 'bg-positive-50 text-positive-700' : 'bg-negative-50 text-negative-700'}`}>
                    {isIncome ? (
                      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                        <path d="M4.5 13.5 9 9l2.5 2.5 4-5M11.5 6.5h4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                        <path d="M4.5 6.5 9 11l2.5-2.5 4 5M11.5 13.5h4v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink-950">{transaction.description}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className={`rounded-full px-2 py-0.5 font-medium ${isIncome ? 'bg-positive-50 text-positive-700' : 'bg-negative-50 text-negative-700'}`}>
                        {isIncome ? 'Ingreso' : 'Gasto'}
                      </span>
                      <span>{transaction.date}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <p className={`text-lg font-semibold ${isIncome ? 'text-positive-700' : 'text-negative-700'}`}>
                    {isIncome ? '+' : '-'}${Number(transaction.amount).toFixed(2)}
                  </p>
                  <div className="flex gap-2">
                    <button className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-ink-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600" type="button" onClick={() => onEditTransaction(transaction)}>
                      Editar
                    </button>
                    <button className="rounded-lg border border-rose-200 px-3 py-2 text-xs font-semibold text-negative-700 transition hover:bg-negative-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500" type="button" onClick={() => onTransactionDeleted(transaction.id)}>
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )
        })
      )}
    </div>
  )
}

export default TransactionList