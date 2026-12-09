import { BarraInferior } from "./BarraInferior";

const amigos = [
    { nombre: "Antonio", iniciales: "AN", color: "bg-cielo" },
    { nombre: "Pepe", iniciales: "PE", color: "bg-lima" },
    { nombre: "Juan", iniciales: "JU", color: "bg-coral" },
];

export function Amigos() {
    return (
        <>
            <main className="mx-auto max-w-md px-6 pb-32 pt-8">
                <section className="rounded-md bg-superficie">
                    <header className="flex items-center justify-between gap-4 p-6">
                        <h1 className="font-display text-titulo-2">
                            Listado de amigos
                        </h1>
                        <a
                            href="#/anadir-amigo"
                            className="btn-secundario h-10 w-10 p-0"
                            aria-label="Añadir amigo"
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
                                <path d="M5 12h14" />
                                <path d="M12 5v14" />
                            </svg>
                        </a>
                    </header>

                    <hr className="border-linea" />

                    <ul className="flex flex-col gap-2 p-6">
                        {amigos.map(({ nombre, iniciales, color }) => (
                            <li
                                key={nombre}
                                className="flex items-center gap-4"
                            >
                                <span className={`avatar ${color}`}>
                                    {iniciales}
                                </span>
                                <span className="flex-1 font-medium">
                                    {nombre}
                                </span>
                                <button
                                    type="button"
                                    className="btn-icono text-peligro hover:bg-peligro/10"
                                    aria-label={`Eliminar a ${nombre} de amigos`}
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
                                        <path d="M22 11h-6" />
                                    </svg>
                                </button>
                            </li>
                        ))}
                    </ul>
                </section>
            </main>

            <BarraInferior activa="amigos" />
        </>
    );
}
