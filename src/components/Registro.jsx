import { useState } from "react";

const errores = {
    "campos-vacios": "Todos los campos son obligatorios",
    "correo-registrado": "Este correo ya está registrado",
    "username-no-disponible": "Este username no está disponible",
    "pass-corta": "La contraseña debe tener 8 caracteres mínimo",
    "pass-no-coinciden": "Las contraseñas no coinciden",
};

export function Registro({ estado, setLoged }) {
    const [res, setRes] = useState(null);
    const [datos, setDatos] = useState({ name: "", apellidos: "", username: "", mail: "", pass: "", pass2: "" });
    const [error, setError] = useState(null);

    function handleChange(e) {
        const { name, value } = e.target;
        setDatos((prevDatos) => ({ ...prevDatos, [name]: value }));
    }

    const entrar = (e) => {
        e.preventDefault();

        const nameValido = datos.name.trim() !== "";
        const apellidosValidos = datos.apellidos.trim() !== "";
        const usernameValido = datos.username.trim() !== "";
        const mailValido = datos.mail.trim() !== "";
        const passValida = datos.pass.length >= 8;
        const passCoinciden = datos.pass === datos.pass2;



        if (!nameValido || !apellidosValidos || !usernameValido || !mailValido || !passValida || !passCoinciden) {
            setError(errores["campos-vacios"]);
            return;
        }

        setLoged(true);
        window.location.hash = "#/inicio";
    };

    return (
        <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-8">
            <p className="mb-8 text-center font-display text-titulo-1 text-lima">
                Quedada
            </p>

            <section className="rounded-md bg-superficie p-6">
                <h1 className="text-center font-display text-titulo-1">
                    Regístrate
                </h1>

                <form className="mt-6 flex flex-col gap-4">
                    {error && (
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
                                name="name"
                                type="text"
                                autoComplete="given-name"
                                className="campo"
                                placeholder="Joel"
                                value={datos.name}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="apellidos" className="etiqueta">
                                Apellidos
                            </label>
                            <input
                                id="apellidos"
                                name="apellidos"
                                type="text"
                                autoComplete="family-name"
                                className="campo"
                                placeholder="Caballero"
                                value={datos.apellidos}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="username" className="etiqueta">
                            Username
                        </label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            autoComplete="username"
                            className="campo"
                            placeholder="joelcab"
                            aria-invalid={estado === "username-no-disponible"}
                            value={datos.username}
                            onChange={handleChange}
                        />
                    </div>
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
                            aria-invalid={estado === "correo-registrado"}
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
                            autoComplete="new-password"
                            className="campo"
                            placeholder="Mínimo 8 caracteres"
                            aria-invalid={estado === "pass-corta"}
                            value={datos.pass}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="pass2" className="etiqueta">
                            Repetir contraseña
                        </label>
                        <input
                            id="pass2"
                            name="pass2"
                            type="password"
                            autoComplete="new-password"
                            className="campo"
                            placeholder="••••••••"
                            aria-invalid={estado === "pass-no-coinciden"}
                            value={datos.pass2}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn-primario mt-2 w-full"
                        onClick={entrar}
                    >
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
