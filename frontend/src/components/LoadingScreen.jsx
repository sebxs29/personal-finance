const LoadingScreen = () => (
    <main role="status" aria-label="Cargando" className="flex min-h-screen items-center justify-center bg-canvas">
        <span aria-hidden="true" className="h-10 w-10 animate-spin rounded-full border-[3px] border-brand-100 border-t-brand-700" />
    </main>
)

export default LoadingScreen
