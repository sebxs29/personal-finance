import { Link } from 'react-router'

const Brand = () => (
  <Link to="/" className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600">
    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-700 text-sm font-bold tracking-tight text-white">
      PF
    </span>
    <span className="text-base font-semibold tracking-tight text-ink-950">
      Personal Finance
    </span>
  </Link>
)

const Home = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-canvas">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Brand />
        <nav aria-label="Navegación principal" className="flex items-center gap-3 sm:gap-6">
          <Link
            to="/login"
            className="rounded-lg px-2 py-2 text-sm font-medium text-ink-700 transition hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            Iniciar sesión
          </Link>
          <Link
            to="/register"
            className="rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 sm:px-5"
          >
            Crear cuenta
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:px-12 lg:pb-24 lg:pt-16">
        <div className="max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/75 px-3 py-1.5 text-xs font-semibold tracking-wide text-brand-700">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
            Finanzas claras, día a día
          </div>
          <h1 className="text-4xl font-semibold leading-[1.12] tracking-[-0.04em] text-ink-950 sm:text-5xl lg:text-[3.55rem]">
            Una visión más clara de tu dinero.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-ink-700 sm:text-lg sm:leading-8">
            Personal Finance te ayuda a organizar ingresos y gastos, y a entender
            tu balance en un solo lugar.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/register"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-brand-700 px-6 text-sm font-semibold text-white transition hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              Empezar gratis
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="ml-2 h-4 w-4">
                <path d="M4.5 10h11m-4.5-4.5L15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              to="/login"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-200 bg-white/70 px-6 text-sm font-semibold text-ink-700 transition hover:border-blue-200 hover:bg-white hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              Ya tengo una cuenta
            </Link>
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-500">
            Registra tu actividad y consulta el resumen cuando lo necesites.
          </p>
        </div>

        <div
          aria-label="Vista previa del resumen financiero y la lista de transacciones"
          className="relative mx-auto w-full max-w-[620px] rounded-[1.75rem] border border-white/80 bg-white/65 p-3 shadow-[0_28px_70px_-48px_rgba(18,36,58,0.42)] backdrop-blur-xl sm:p-5"
        >
          <div className="absolute -right-8 -top-8 -z-10 h-40 w-40 rounded-full bg-blue-100/70 blur-3xl" />
          <div className="rounded-[1.25rem] border border-slate-100 bg-white p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500">Tu espacio financiero</p>
                <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink-950">
                  Resumen general
                </h2>
              </div>
              <span className="rounded-full border border-blue-100 bg-blue-50/80 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
                Vista previa
              </span>
            </div>

            <div className="mt-6 rounded-2xl bg-ink-950 p-5 text-white sm:p-6">
              <p className="text-xs font-medium text-blue-100/80">Balance total</p>
              <p className="mt-3 text-3xl font-semibold tracking-tight">—</p>
              <div className="mt-5 h-px bg-white/15" />
              <p className="mt-3 text-xs text-blue-100/75">
                Un resumen de tus ingresos y gastos registrados
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Ingresos
                </div>
                <p className="mt-3 text-lg font-semibold text-ink-950">—</p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-rose-400" />
                  Gastos
                </div>
                <p className="mt-3 text-lg font-semibold text-ink-950">—</p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-sm font-semibold text-ink-950">Transacciones</h3>
                <span className="text-xs text-slate-400">Actividad registrada</span>
              </div>
              <div className="flex items-center gap-3 py-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-brand-700">
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                    <path d="M4 5.5h12M4 10h8m-8 4.5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
                <p className="text-xs leading-5 text-slate-500">
                  Tus movimientos aparecerán aquí al registrarlos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="features-heading" className="border-t border-slate-200/80 bg-white/55">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
          <div className="mb-7 max-w-lg">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
              Lo esencial, bien organizado
            </p>
            <h2 id="features-heading" className="mt-2 text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">
              Lo que necesitas para tener claridad.
            </h2>
          </div>
          <div className="grid gap-7 sm:grid-cols-3 sm:gap-8">
            <div className="flex gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-brand-700">
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                  <path d="M3.5 6.5h13v9h-13v-9Zm0 2.5h13M6 4h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <h3 className="text-sm font-semibold text-ink-950">Registra tus movimientos</h3>
                <p className="mt-1 text-sm leading-6 text-ink-700">Añade y actualiza ingresos y gastos en tu actividad.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-brand-700">
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                  <path d="M4 15.5 8 11l3 2 5-6M12.5 7H16v3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <h3 className="text-sm font-semibold text-ink-950">Consulta tu balance</h3>
                <p className="mt-1 text-sm leading-6 text-ink-700">Revisa el balance total junto con ingresos y gastos.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-brand-700">
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                  <path d="M5 4.5h10v12H5v-12Zm2.5 3h5m-5 3h5m-5 3h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <h3 className="text-sm font-semibold text-ink-950">Mantén todo a la vista</h3>
                <p className="mt-1 text-sm leading-6 text-ink-700">Encuentra tus transacciones en un espacio sencillo y claro.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
