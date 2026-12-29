import { auth } from "../firebase/firebase.js"
import { useForm } from "react-hook-form"
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"
import { Link, useNavigate } from "react-router"
import { useAuth } from "../hooks/useAuth.js"

const Register = () => {

    const { refreshUser } = useAuth()

    const navigate = useNavigate()

    const { register, handleSubmit, formState: {errors, isSubmitting}, getValues, setError } = useForm()

    const onSubmit = async (data) => {

        const { name, email, password } = data

        try {

            // 1. Crea la cuenta en Firebase. Si funciona, el usuario queda logueado automáticamente
            const userCredential = await createUserWithEmailAndPassword(auth, email, password)

            // 2. Guarda el nombre en el perfil. Va en su propio try/catch porque la cuenta
            //    YA existe en este punto: si esto falla, no debemos mostrar "registro fallido",
            //    ya que el usuario se quedaría atascado (al reintentar saldría "correo ya registrado")
            try {
                await updateProfile(userCredential.user, { displayName: name })
                await refreshUser()
            } catch (profileError) {
                // El nombre se puede corregir después, no bloqueamos el registro
                console.log("No se pudo guardar el nombre:", profileError.message)
            }

            // 3. El usuario ya tiene sesión, así que va directo al dashboard (no al login)
            navigate("/dashboard")

        } catch (error) {

            // Errores de createUserWithEmailAndPassword
            if (error.code === "auth/email-already-in-use") {
                setError("email", { message: "Este correo ya está registrado"})
            } else if (error.code === "auth/network-request-failed") {
                setError("root", { message: "Revisa tu conexión a internet"})
            } else {
                setError("root", { message: "No se pudo completar el registro. Intenta de nuevo"})
                console.log("Error: ", error.message)
            }

        }

    }

    return (
        <main className="min-h-screen bg-canvas px-5 pb-8 sm:px-8">
            <header className="mx-auto flex max-w-7xl items-center justify-between py-5">
                <Link to="/" className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-700 text-xs font-bold tracking-tight text-white">PF</span>
                    <span className="text-sm font-semibold tracking-tight text-ink-950">Personal Finance</span>
                </Link>
                <Link to="/" className="rounded-lg px-2 py-2 text-sm font-medium text-ink-700 transition hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
                    Inicio
                </Link>
            </header>

            <div className="mx-auto grid max-w-6xl items-center gap-10 py-8 lg:min-h-[calc(100vh-88px)] lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:py-12">
                <section className="hidden max-w-xl lg:block">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">Un espacio para tus finanzas</p>
                    <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.035em] text-ink-950 xl:text-5xl">
                        Empieza con una imagen más clara.
                    </h2>
                    <p className="mt-5 max-w-md text-base leading-7 text-ink-700">
                        Registra tus movimientos y consulta ingresos, gastos y balance desde un mismo lugar.
                    </p>
                    <div className="mt-9 rounded-2xl border border-white/80 bg-white/70 p-5 shadow-[0_20px_55px_-42px_rgba(18,36,58,0.35)] backdrop-blur-lg">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <p className="text-xs font-medium text-slate-500">Personal Finance</p>
                                <p className="mt-1 text-sm font-semibold text-ink-950">Todo empieza con claridad</p>
                            </div>
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-brand-700">
                                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5">
                                    <path d="M4.5 10h11m-4.5-4.5L15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                        </div>
                        <div className="mt-5 grid grid-cols-3 gap-3">
                            {["Balance", "Ingresos", "Gastos"].map((item) => (
                                <div key={item} className="rounded-xl border border-slate-100 bg-white/80 px-3 py-3">
                                    <p className="text-[11px] text-slate-500">{item}</p>
                                    <div className="mt-3 h-2 w-12 rounded-full bg-blue-100" />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section aria-labelledby="register-heading" className="mx-auto w-full max-w-[500px] rounded-[1.5rem] border border-white bg-white/90 p-6 shadow-[0_24px_70px_-48px_rgba(18,36,58,0.4)] backdrop-blur-xl sm:p-9">
                    <div className="mb-6">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">Crea tu cuenta</p>
                        <h1 id="register-heading" className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-[1.75rem]">
                            Empieza a organizarte
                        </h1>
                        <p className="mt-2 text-sm leading-6 text-ink-700">
                            Unos datos y tendrás tu espacio personal listo.
                        </p>
                    </div>

                    {errors.root && (
                        <p role="alert" aria-live="assertive" className="mb-5 rounded-xl border border-rose-200 bg-negative-50 px-4 py-3 text-sm font-medium text-negative-700">
                            {errors.root.message}
                        </p>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                        <div>
                            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink-700">
                                Nombre completo
                            </label>
                            <div className="relative">
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400">
                                    <circle cx="12" cy="8" r="3.5" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 20a6.5 6.5 0 0 1 13 0" />
                                </svg>
                                <input
                                    id="name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Tu nombre"
                                    aria-invalid={Boolean(errors.name)}
                                    aria-describedby={errors.name ? "name-error" : undefined}
                                    className={`w-full rounded-xl border bg-slate-50/80 py-2.5 pl-10 pr-3.5 text-sm text-ink-950 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 ${errors.name ? "border-rose-300 focus:border-rose-400 focus:ring-rose-100" : "border-slate-200 focus:border-brand-600 focus:ring-blue-100"}`}
                                    {...register("name", {required: "El nombre completo es obligatorio"})}
                                />
                            </div>
                            {errors.name && <p id="name-error" role="alert" className="mt-1.5 text-sm font-medium text-negative-700">{errors.name.message}</p>}
                        </div>

                        <div>
                            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink-700">
                                Correo electrónico
                            </label>
                            <div className="relative">
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400">
                                    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 7 7.5 5.5L19.5 7" />
                                </svg>
                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="nombre@correo.com"
                                    aria-invalid={Boolean(errors.email)}
                                    aria-describedby={errors.email ? "email-error" : undefined}
                                    className={`w-full rounded-xl border bg-slate-50/80 py-2.5 pl-10 pr-3.5 text-sm text-ink-950 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 ${errors.email ? "border-rose-300 focus:border-rose-400 focus:ring-rose-100" : "border-slate-200 focus:border-brand-600 focus:ring-blue-100"}`}
                                    {...register("email", {required: "El correo es obligatorio",
                                      // VALIDAR CORREO
                                      pattern: {
                                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                          message: "Ingresa un correo válido",
                                      }
                                    })}
                                />
                            </div>
                            {errors.email && <p id="email-error" role="alert" className="mt-1.5 text-sm font-medium text-negative-700">{errors.email.message}</p>}
                        </div>

                        <div>
                            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-ink-700">
                                Contraseña
                            </label>
                            <div className="relative">
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400">
                                    <rect x="4.5" y="10" width="15" height="10" rx="2" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 10V7a4 4 0 0 1 8 0v3" />
                                </svg>
                                <input
                                    id="password"
                                    type="password"
                                    autoComplete="new-password"
                                    placeholder="Mínimo 6 caracteres"
                                    aria-invalid={Boolean(errors.password)}
                                    aria-describedby={errors.password ? "password-error" : undefined}
                                    className={`w-full rounded-xl border bg-slate-50/80 py-2.5 pl-10 pr-3.5 text-sm text-ink-950 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 ${errors.password ? "border-rose-300 focus:border-rose-400 focus:ring-rose-100" : "border-slate-200 focus:border-brand-600 focus:ring-blue-100"}`}
                                    {...register("password", {required: "La contraseña es obligatoria",
                                      // VALIDAR LONGITUD
                                      minLength: { value: 6, message: "Mínimo 6 caracteres"},
                                      // al validar password, revalida también confirmar
                                      deps: ["confirmPassword"]
                                    })}
                                />
                            </div>
                            {errors.password && <p id="password-error" role="alert" className="mt-1.5 text-sm font-medium text-negative-700">{errors.password.message}</p>}
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium text-ink-700">
                                Confirmar contraseña
                            </label>
                            <div className="relative">
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400">
                                    <rect x="4.5" y="10" width="15" height="10" rx="2" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 10V7a4 4 0 0 1 8 0v3" />
                                </svg>
                                <input
                                    id="confirmPassword"
                                    type="password"
                                    autoComplete="new-password"
                                    placeholder="Repite tu contraseña"
                                    aria-invalid={Boolean(errors.confirmPassword)}
                                    aria-describedby={errors.confirmPassword ? "confirm-password-error" : undefined}
                                    className={`w-full rounded-xl border bg-slate-50/80 py-2.5 pl-10 pr-3.5 text-sm text-ink-950 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 ${errors.confirmPassword ? "border-rose-300 focus:border-rose-400 focus:ring-rose-100" : "border-slate-200 focus:border-brand-600 focus:ring-blue-100"}`}
                                    {...register("confirmPassword", {required: "Debes confirmar tu contraseña",
                                      // VALIDAR CONTRASEÑAS IGUALES
                                      validate: (value) =>
                                          value === getValues("password") || "Las contraseñas no coinciden"
                                    })}
                                />
                            </div>
                            {errors.confirmPassword && <p id="confirm-password-error" role="alert" className="mt-1.5 text-sm font-medium text-negative-700">{errors.confirmPassword.message}</p>}
                        </div>

                        <button
                            className="mt-2 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
                            type="submit"
                            disabled={isSubmitting}
                            aria-busy={isSubmitting}
                        >
                            {isSubmitting && (
                                <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                            )}
                            {isSubmitting ? "Registrando..." : "Registrarse"}
                        </button>
                    </form>

                    <p className="mt-5 border-t border-slate-100 pt-4 text-center text-sm text-ink-700">
                        ¿Ya tienes una cuenta?{" "}
                        <Link to="/login" className="font-semibold text-brand-700 transition hover:text-brand-600 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
                            Inicia sesión
                        </Link>
                    </p>
                </section>
            </div>
        </main>
    )
}

export default Register
