export function Error404({ from }) {
    return (
        <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-8">
            <p className="mb-8 text-center font-display text-titulo-1 text-lima">Quedada</p>

            <section className="animate-pop rounded-md bg-superficie p-6 text-center">
                <p className="font-display text-display text-coral">404</p>
                <h1 className="mt-4 font-display text-titulo-1">Página no encontrada</h1>
                <p className="mt-2 text-texto-suave">
                    La página que buscas no existe o ha cambiado de sitio.
                </p>

                <a href={`#/${from}`} className="btn-primario mt-6 w-full">Volver al inicio</a>
            </section>
        </main>
    );
}
