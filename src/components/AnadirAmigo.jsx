import { BarraInferior } from "./BarraInferior";

const usuarios = [
    { username: "maria07", inicial: "M", color: "bg-coral" },
    { username: "rajoy87", inicial: "R", color: "bg-cielo" },
    { username: "marcos_gg", inicial: "M", color: "bg-lima" },
];

export function AnadirAmigo({ estado }) {
    const sinResultados = estado === "sin-resultados";

    return (
        <>
            <main className="mx-auto max-w-md px-6 pb-32 pt-8">
                <a
                    href="#/amigos"
                    className="mb-4 inline-flex items-center gap-2 rounded-sm text-cuerpo-sm text-texto-suave hover:text-texto"
                >
                    <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="m12 19-7-7 7-7" />
                        <path d="M19 12H5" />
                    </svg>
                    Volver a amigos
                </a>

                <section className="rounded-md bg-superficie p-6">
                    <h1 className="font-display text-titulo-2">Añadir amigo</h1>

                    <form
                        className="mt-4"
                        role="search"
                        action="#/anadir-amigo/sin-resultados"
                    >
                        <label htmlFor="buscar" className="sr-only">
                            Escribe el username
                        </label>
                        <div className="flex gap-2">
                            <input
                                id="buscar"
                                type="search"
                                autoComplete="off"
                                defaultValue={sinResultados ? "xavi_99" : ""}
                                className="campo"
                                placeholder="Escribe el username"
                            />
                            <button
                                type="submit"
                                className="btn-secundario h-12 w-12 shrink-0 p-0"
                                aria-label="Buscar"
                            >
                                <svg
                                    className="h-5 w-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <circle cx="11" cy="11" r="8" />
                                    <path d="m21 21-4.3-4.3" />
                                </svg>
                            </button>
                        </div>
                    </form>

                    {sinResultados ? (
                        <p
                            className="mt-6 animate-pop text-center text-cuerpo-sm text-texto-suave"
                            role="status"
                        >
                            No hay nadie con ese username. Revisa cómo se
                            escribe.
                        </p>
                    ) : (
                        <ul className="mt-6 flex flex-col gap-2">
                            {usuarios.map(({ username, inicial, color }) => (
                                <li
                                    key={username}
                                    className="flex items-center gap-4"
                                >
                                    <span className={`avatar ${color}`}>
                                        {inicial}
                                    </span>
                                    <span className="flex-1 font-medium">
                                        {username}
                                    </span>
                                    <button
                                        type="button"
                                        className="btn-icono"
                                        aria-label={`Agregar a ${username}`}
                                    >
                                        <svg
                                            className="h-5 w-5"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                        >
                                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                            <circle cx="9" cy="7" r="4" />
                                            <path d="M19 8v6" />
                                            <path d="M22 11h-6" />
                                        </svg>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </main>

            <BarraInferior activa="amigos" />
        </>
    );
}
