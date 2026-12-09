const errores = {
    "correo-registrado": "Este correo ya está registrado",
    "username-no-disponible": "Este username no está disponible",
    "pass-corta": "La contraseña debe tener 8 caracteres mínimo",
    "pass-no-coinciden": "Las contraseñas no coinciden",
};

export function Registro({ estado }) {
    const error = errores[estado];
    
    return (
        <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-8">
            <p className="mb-8 text-center font-display text-titulo-1 text-lima">
                Quedada
            </p>

            <section className="rounded-md bg-superficie p-6">
                <h1 className="text-center font-display text-titulo-1">
                    Regístrate
                </h1>

                <form className="mt-6 flex flex-col gap-4" action="inicio.html">

                {error && (
                    <p className="animate-pop alerta alerta-error" role="alert">
                        <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 8v4" /><path d="M12 16h.01" /></svg>
                        {error}
                    </p>
                )}

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="nombre" className="etiqueta">
                                Nombre
                            </label>
                            <input
                                id="nombre"
                                type="text"
                                autoComplete="given-name"
                                className="campo"
                                placeholder="Joel"
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="apellidos" className="etiqueta">
                                Apellidos
                            </label>
                            <input
                                id="apellidos"
                                type="text"
                                autoComplete="family-name"
                                className="campo"
                                placeholder="Caballero"
                            />
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="username" className="etiqueta">
                            Username
                        </label>
                        <input
                            id="username"
                            type="text"
                            autoComplete="username"
                            className="campo"
                            placeholder="joelcab"
                            aria-invalid={estado === "username-no-disponible"}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="mail" className="etiqueta">
                            Mail
                        </label>
                        <input
                            id="mail"
                            type="email"
                            autoComplete="email"
                            className="campo"
                            placeholder="tu@correo.com"
                            aria-invalid={estado === "correo-registrado"}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="pass" className="etiqueta">
                            Contraseña
                        </label>
                        <input
                            id="pass"
                            type="password"
                            autoComplete="new-password"
                            className="campo"
                            placeholder="Mínimo 8 caracteres"
                            aria-invalid={estado === "pass-corta"}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="pass2" className="etiqueta">
                            Repetir contraseña
                        </label>
                        <input
                            id="pass2"
                            type="password"
                            autoComplete="new-password"
                            className="campo"
                            placeholder="••••••••"
                            aria-invalid={estado === "pass-no-coinciden"}
                        />
                    </div>

                    <button type="submit" className="btn-primario mt-2 w-full">
                        Registrarme
                    </button>
                </form>

                <hr className="my-6 border-linea" />

                <p className="text-center text-cuerpo-sm text-texto-suave">
                    ¿Ya tienes cuenta?
                    <a
                        href="#/login"
                        className="block font-semibold text-cielo underline-offset-4 hover:underline"
                    >
                        Inicia sesión
                    </a>
                </p>
            </section>
        </main>
    );
}
