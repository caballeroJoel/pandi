import { useState } from "react";
import { BarraInferior } from "./BarraInferior";
import { LinkSala } from "./LinkSala";

const errores = {
    "codigo-invalido": "La sala con ese código no existe",
    "sala-cerrada": "Esta sala ya no está abierta",
    "sala-completa": "Esta sala ya está llena",
};

export function Inicio({ user, salas, usuarios }) {
    const [error, setError] = useState();
    const [codigo, setCodigo] = useState("");

    function cambioCod(e) {
        setCodigo(e.target.value.toUpperCase());
    }

    // console.log(salas);
    const mostrarSalas = salas.filter((s) => s.privacidad === "publica");
    // console.log(mostrarSalas);

    function buscarPorCod(e) {
        e.preventDefault();
        const sala = salas.find((s) => s.codigo === codigo);

        if (!sala) {
            setError("codigo-invalido");
            return;
        }
        if (sala.jugadores.length >= sala.max) {
            setError("sala-completa");
            return;
        }
        window.location.hash = `#/sala/${sala.id}`;
    }

    return (
        <>
            <main className="mx-auto max-w-md px-6 pb-32 pt-8">
                <header className="mb-6 flex items-center justify-between">
                    <p className="font-display text-titulo-2 text-lima">
                        Quedada
                    </p>
                    <span className="text-cuerpo-sm text-texto-suave">
                        Hola, {user.nombre}
                    </span>
                </header>

                <a href="#/crear-sala" className="btn-primario w-full">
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
                    Crear sala
                </a>

                <form className="mt-4" onSubmit={buscarPorCod}>
                    <label htmlFor="codigo" className="etiqueta mb-2 block">
                        Unirme con código
                    </label>
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-texto-suave">
                                #
                            </span>
                            <input
                                id="codigo"
                                name="codigo"
                                type="text"
                                maxLength={6}
                                autoComplete="off"
                                spellCheck="false"
                                className="campo pl-9 font-mono uppercase tracking-[0.2em]"
                                placeholder="K7PQ2M"
                                value={codigo}
                                onChange={cambioCod}
                            />
                        </div>
                        <button type="submit" className="btn-secundario">
                            Unirse
                        </button>
                    </div>

                    {error && (
                        <p
                            className="animate-pop alerta alerta-error mt-2"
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
                            {errores[error]}
                        </p>
                    )}
                </form>

                <section className="mt-8">
                    <h2 className="etiqueta mb-4">Salas públicas</h2>

                    <ul className="flex flex-col gap-4">
                        {mostrarSalas.map((sala) => (
                            <LinkSala
                                key={sala.id}
                                sala={sala}
                                usuarios={usuarios}
                                setError={setError}
                            />
                        ))}
                    </ul>
                </section>
            </main>

            <BarraInferior activa="inicio" />
        </>
    );
}
