import { BarraInferior } from "./BarraInferior";

export function Usuario({ estado }) {
    return (
        <>
            <main className="mx-auto max-w-md px-6 pb-32 pt-8">
                <section className="rounded-md bg-superficie">
                    <header className="flex items-center gap-4 p-6">
                        <span className="avatar h-20 w-20 bg-lima font-display text-titulo-2">
                            JC
                        </span>
                        <div className="min-w-0 flex-1">
                            <h1 className="truncate font-display text-titulo-2">
                                joelcab
                            </h1>
                            <p className="truncate text-cuerpo-sm text-texto-suave">
                                Joel Caballero Lucia
                            </p>
                        </div>
                        <button
                            type="button"
                            className="btn-icono self-start"
                            aria-label="Editar perfil"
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
                                <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
                                <path d="m15 5 4 4" />
                            </svg>
                        </button>
                    </header>

                    <hr className="border-linea" />

                    <div className="flex flex-col gap-4 p-6">
                        <div>
                            <p className="etiqueta">Email</p>
                            <p className="mt-1 break-all">joel@correo.com</p>
                        </div>

                        {estado === "correo-enviado" && (
                            <p
                                className="animate-pop alerta alerta-info"
                                role="alert"
                            >
                                <svg
                                    className="mt-0.5 h-4 w-4 shrink-0"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <rect
                                        width="20"
                                        height="16"
                                        x="2"
                                        y="4"
                                        rx="2"
                                    />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                </svg>
                                Te hemos enviado un correo para cambiar la
                                contraseña.
                            </p>
                        )}

                        <a
                            href="#/usuario/correo-enviado"
                            className="btn-secundario w-full"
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
                                <rect
                                    width="18"
                                    height="11"
                                    x="3"
                                    y="11"
                                    rx="2"
                                />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                            Cambiar contraseña
                        </a>
                        <a href="#/login" className="btn-peligro w-full">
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
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                <path d="m16 17 5-5-5-5" />
                                <path d="M21 12H9" />
                            </svg>
                            Cerrar sesión
                        </a>
                    </div>
                </section>
            </main>

            <BarraInferior activa="usuario" />
        </>
    );
}
