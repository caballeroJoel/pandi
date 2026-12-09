const enlaces = [
    {
        ruta: "inicio",
        texto: "Inicio",
        icono: (
            <>
                <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </>
        ),
    },
    {
        ruta: "amigos",
        texto: "Amigos",
        icono: (
            <>
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </>
        ),
    },
    {
        ruta: "usuario",
        texto: "Perfil",
        icono: (
            <>
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
            </>
        ),
    },
];

export function BarraInferior({ activa }) {
    return (
        <nav
            className="fixed inset-x-0 bottom-0 border-t border-linea bg-superficie"
            aria-label="Navegación principal"
        >
            <ul className="mx-auto flex max-w-md justify-around px-6 py-2">
                {enlaces.map(({ ruta, texto, icono }) => (
                    <li key={ruta}>
                        <a
                            href={`#/${ruta}`}
                            aria-current={ruta === activa ? "page" : undefined}
                            className={`flex flex-col items-center gap-1 rounded-md px-4 py-2 ${ruta === activa ? "text-lima" : "text-texto-suave hover:text-texto"}`}
                        >
                            <svg
                                className="h-6 w-6"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                {icono}
                            </svg>
                            <span className="text-etiqueta">{texto}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
