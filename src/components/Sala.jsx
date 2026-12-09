const jugadores = [
    { nombre: "Pepe", iniciales: "PE", color: "bg-lima" },
    { nombre: "Antonio", iniciales: "AN", color: "bg-cielo" },
    { nombre: "Cristo", iniciales: "CR", color: "bg-texto" },
];

export function Sala({ estado }) {
    return (
        <>
            <main className="mx-auto max-w-md px-6 py-8">
                <section className="rounded-md bg-superficie">
                    <header className="p-6">
                        <div className="flex items-start justify-between gap-4">
                            <h1 className="font-display text-titulo-1">Sala de Joel</h1>
                            <a href="#/sala/modal-eliminar" className="btn-icono text-peligro hover:bg-peligro/10" aria-label="Eliminar sala">
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                            </a>
                        </div>

                        <p className="etiqueta mt-6">Código de sala</p>
                        <div className="mt-1 flex flex-wrap items-center gap-4">
                            <p className="select-all font-mono text-codigo-sala">K7PQ2M</p>
                            <button type="button" className="btn-secundario rounded-pill px-4 py-2 text-cuerpo-sm">
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>
                                Copiar código
                            </button>
                        </div>

                        <div className="mt-6 flex items-center justify-between">
                            <p className="etiqueta">Jugadores</p>
                            <p className="text-cuerpo-sm font-semibold">4/10</p>
                        </div>
                    </header>

                    <hr className="border-linea" />

                    <ul className="flex flex-col gap-2 p-6">
                        <li className="flex items-center gap-4">
                            <span className="avatar bg-coral ring-2 ring-coral ring-offset-2 ring-offset-superficie">JC</span>
                            <span className="flex-1 font-medium">Joel Caballero</span>
                            <span className="inline-flex items-center gap-1 rounded-pill border border-coral px-2 py-1 text-etiqueta uppercase text-coral">
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" /><path d="M5 21h14" /></svg>
                                Anfitrión
                            </span>
                        </li>

                        {jugadores.map(({ nombre, iniciales, color }) => (
                            <li key={nombre} className="flex items-center gap-4">
                                <span className={`avatar ${color}`}>{iniciales}</span>
                                <span className="flex-1 font-medium">{nombre}</span>
                                <button type="button" className="btn-icono text-peligro hover:bg-peligro/10" aria-label={`Expulsar a ${nombre}`}>
                                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="m17 8 5 5" /><path d="m22 8-5 5" /></svg>
                                </button>
                            </li>
                        ))}

                        <li className="flex items-center gap-4 text-texto-suave">
                            <span className="avatar border-2 border-dashed border-texto-suave"></span>
                            <span className="flex-1 text-cuerpo-sm">Esperando jugadores…</span>
                        </li>
                    </ul>

                    <hr className="border-linea" />

                    <footer className="flex flex-col gap-2 p-6">
                        <button type="button" className="btn-primario w-full">Empezar partida</button>
                        <a href="#/sala/modal-salir" className="btn-peligro w-full">
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /></svg>
                            Salir de la sala
                        </a>
                    </footer>
                </section>
            </main>
        </>
    );
}