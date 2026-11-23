const TransactionList = ({
  transactions,
  onTransactionDeleted,
  onEditTransaction
}) => {
  return (
    <div className="space-y-3">
      {transactions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-xl text-slate-400">∅</div>
          <h3 className="mt-4 font-semibold text-slate-800">Aún no hay transacciones</h3>
          <p className="mx-auto mt-1 max-w-xs text-sm leading-6 text-slate-500">
            Registra tu primer ingreso o gasto para comenzar a organizar tus finanzas.
          </p>
        </div>
      ) : (
        transactions.map((transaction) => {
          const isIncome = transaction.type === 'INCOME'

          return (
            <article key={transaction.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 hover:shadow-md sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg font-semibold ${isIncome ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                    {isIncome ? '↗' : '↘'}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-900">{transaction.description}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className={`rounded-full px-2 py-0.5 font-medium ${isIncome ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                        {isIncome ? 'Ingreso' : 'Gasto'}
                      </span>
                      <span>{transaction.date}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <p className={`text-lg font-bold ${isIncome ? 'text-emerald-700' : 'text-rose-600'}`}>
                    {isIncome ? '+' : '-'}${Number(transaction.amount).toFixed(2)}
                  </p>
                  <div className="flex gap-2">
                    <button className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-[#EAF0FF] hover:bg-[#F4F7FF] hover:text-[#3D65C4] focus:outline-none focus:ring-4 focus:ring-[#5882E8]/10" type="button" onClick={() => onEditTransaction(transaction)}>
                      Editar
                    </button>
                    <button className="rounded-lg border border-rose-100 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 focus:outline-none focus:ring-4 focus:ring-rose-500/10" type="button" onClick={() => onTransactionDeleted(transaction.id)}>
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