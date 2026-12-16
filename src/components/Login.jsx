import { useState } from "react";

export function Login({ setLoged, usuarios, setUser }) {
    const [res, setRes] = useState(null);
    const [datos, setDatos] = useState({ mail: "", pass: "" });

    function handleChange(e) {
        const { name, value } = e.target;
        setDatos((prevDatos) => ({ ...prevDatos, [name]: value }));
    }

    const log = (e) => {
        e.preventDefault();

        const usuarioEncontrado = usuarios.find(
            (usuario) =>
                usuario.correo === datos.mail && usuario.passwd === datos.pass
        );


        if (usuarioEncontrado) {
            console.log("Usuario encontrado:", usuarioEncontrado);
            setRes("ok");
            const t = setTimeout(() => {
                setLoged(true);
                setUser(usuarioEncontrado);
                window.location.hash = "#/inicio";
            }, 1500);
        } else {
            setRes("incorrecto");
        }
    };

    return (
        <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-8">

            <p className="mb-8 text-center font-display text-titulo-1 text-lima">
                Quedada
            </p>

            <section className="rounded-md bg-superficie p-6">
                <h1 className="text-center font-display text-titulo-1">
                    Inicio de sesión
                </h1>

                <form className="mt-6 flex flex-col gap-4">
                    {res === "ok" && (
                        <div>
                            <p
                                className="animate-pop alerta alerta-ok"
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
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.33" />
                                    <path d="m9 11 3 3L22 4" />
                                </svg>
                                Inicio de sesión exitoso
                            </p>
                        </div>
                    )}

                    {res === "incorrecto" && (
                        <div>
                            <p
                                className="animate-pop alerta alerta-error"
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
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M12 8v4" />
                                    <path d="M12 16h.01" />
                                </svg>
                                Usuario o contraseña incorrectos
                            </p>
                        </div>
                    )}

                    <div className="flex flex-col gap-2">
                        <label htmlFor="mail" className="etiqueta">
                            Mail
                        </label>
                        <input
                            id="mail"
                            name="mail"
                            type="email"
                            autoComplete="email"
                            className="campo"
                            placeholder="tu@correo.com"
                            value={datos.mail}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="pass" className="etiqueta">
                            Contraseña
                        </label>
                        <input
                            id="pass"
                            name="pass" 
                            type="password"
                            autoComplete="current-password"
                            className="campo"
                            placeholder="••••••••"
                            value={datos.pass}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn-primario mt-2 w-full"
                        onClick={log}
                    >
                        Entrar
                    </button>
                </form>

                <hr className="my-6 border-linea" />

                <p className="text-center text-cuerpo-sm text-texto-suave">
                    ¿No tienes cuenta?
                    <a
                        href="#/registro"
                        className="block font-semibold text-cielo underline-offset-4 hover:underline"
                    >
                        Regístrate
                    </a>
                </p>
            </section>
        </main>
    );
}
