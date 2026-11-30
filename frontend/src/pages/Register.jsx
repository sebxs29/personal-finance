import { auth } from "../firebase/firebase.js"
import { useForm } from "react-hook-form"
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"

const Register = () => {

    const { register, handleSubmit, formState: {errors, isSubmitting}, watch, setError } = useForm()

    const onSubmit = async (data) => {

        const { name, email, password } = data
        try {

            const userCredential = await createUserWithEmailAndPassword(auth, email, password)
            
            await updateProfile(userCredential.user, {displayName: name})

            console.log("Usuario creado:", userCredential.user)

        } catch (error) {

            if (error.code === "auth/email-already-in-use") {
                setError("email", { message: "Este correo ya está registrado"})
            } else {
                setError("root", { message: "No se pudo completar el registro. Intenta de nuevo"})
                console.log("Error: ", error.message)
            }

        }

    }
  return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-8 text-slate-900 sm:px-6">
        <div className="w-full max-w-md">
          <header className="mb-6 flex items-center justify-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3D65C4] text-lg font-bold text-white shadow-sm shadow-[#3D65C4]/20">
              PF
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3D65C4]">
                Finanzas personales
              </p>
              <p className="text-lg font-bold tracking-tight text-slate-950">
                Personal Finance
              </p>
            </div>
          </header>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-bold tracking-tight text-slate-950">
                Crear una cuenta
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Empieza a organizar tus finanzas y a tomar mejores decisiones con tu dinero.
              </p>
            </div>

            {errors.root && (
              <p role="alert" className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                {errors.root.message}
              </p>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Nombre completo
                </label>
                <div className="relative">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400">
                    <circle cx="12" cy="8" r="3.5" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 20a6.5 6.5 0 0 1 13 0" />
                  </svg>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F7FF] py-2.5 pl-10 pr-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#5882E8] focus:bg-white focus:ring-4 focus:ring-[#5882E8]/10"
                    {...register("name", {required: "El nombre completo es obligatorio"})}
                  />
                </div>
                {errors.name && <p id="name-error" role="alert" className="mt-1.5 text-sm font-medium text-rose-700">{errors.name.message}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Correo electrónico
                </label>
                <div className="relative">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400">
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 7 7.5 5.5L19.5 7" />
                  </svg>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F7FF] py-2.5 pl-10 pr-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#5882E8] focus:bg-white focus:ring-4 focus:ring-[#5882E8]/10"
                    {...register("email", {required: "El correo es obligatorio",
                      // VALIDAR CORREO
                      pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Ingresa un correo válido",
                      }
                    })}
                  />
                </div>
                {errors.email && <p id="email-error" role="alert" className="mt-1.5 text-sm font-medium text-rose-700">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Contraseña
                </label>
                <div className="relative">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400">
                    <rect x="4.5" y="10" width="15" height="10" rx="2" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                  <input
                    id="password"
                    type="password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "password-error" : undefined}
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F7FF] py-2.5 pl-10 pr-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#5882E8] focus:bg-white focus:ring-4 focus:ring-[#5882E8]/10"
                    {...register("password", {required: "La contraseña es obligatoria",
                      // VALIDAR LONGITUD
                      minLength: { value: 6, message: "Mínimo 6 caracteres"},
                      // al validar password, revalida también confirmar
                      deps: ["confirmPassword"]
                    })}
                  />
                </div>
                {errors.password && <p id="password-error" role="alert" className="mt-1.5 text-sm font-medium text-rose-700">{errors.password.message}</p>}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Confirmar contraseña
                </label>
                <div className="relative">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400">
                    <rect x="4.5" y="10" width="15" height="10" rx="2" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                  <input
                    id="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={errors.confirmPassword ? "confirm-password-error" : undefined}
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F7FF] py-2.5 pl-10 pr-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#5882E8] focus:bg-white focus:ring-4 focus:ring-[#5882E8]/10"
                    {...register("confirmPassword", {required: "Debes confirmar tu contraseña",
                      // VALIDAR CONTRASEÑAS IGUALES
                      validate: (value) =>
                          value === watch("password") || "Las contraseñas no coinciden"
                    })}
                  />
                </div>
                {errors.confirmPassword && <p id="confirm-password-error" role="alert" className="mt-1.5 text-sm font-medium text-rose-700">{errors.confirmPassword.message}</p>}
              </div>

              <button
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#5882E8] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3D65C4] focus:outline-none focus:ring-4 focus:ring-[#5882E8]/20 disabled:cursor-not-allowed disabled:opacity-60"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting && (
                  <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                )}
                {isSubmitting ? "Registrando...": "Registrarse"}
              </button>
            </form>

            <p className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-500">
              ¿Ya tienes una cuenta?{" "}
              <a href="/login" className="font-semibold text-[#3D65C4] transition hover:text-[#5882E8] focus:outline-none focus:underline">
                Inicia sesión
              </a>
            </p>
          </section>
        </div>
      </main>
  )
}

export default Register