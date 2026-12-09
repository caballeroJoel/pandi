import { BarraInferior } from "./BarraInferior";

const errores = {
    "nombre-vacio": "El nombre no puede estar vacío",
    "privacidad": "Selecciona la privacidad",
    "max-usuarios": "Marca el máximo de usuarios",
};

export function CrearSala({ estado }) {
    const error = errores[estado];

    return (
        <>
            <main className="mx-auto max-w-md px-6 pb-32 pt-8">
                <section className="rounded-md bg-superficie p-6">
                    <h1 className="text-center font-display text-titulo-1">Crear sala</h1>

                    <form className="mt-6 flex flex-col gap-4" action="#/sala">
                        {error && (
                            <p className="animate-pop alerta alerta-error" role="alert">
                                <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 8v4" /><path d="M12 16h.01" /></svg>
                                {error}
                            </p>
                        )}

                        <div className="flex flex-col gap-2">
                            <label htmlFor="nombre" className="etiqueta">Nombre de la sala</label>
                            <input id="nombre" type="text" maxLength={30} aria-invalid={estado === "nombre-vacio"} className="campo" placeholder="Sala de Joel" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="privacidad" className="etiqueta">Privacidad</label>
                            <div className="relative">
                                <select id="privacidad" defaultValue="" aria-invalid={estado === "privacidad"} className="campo appearance-none pr-10">
                                    <option value="" disabled>Elige una opción</option>
                                    <option value="publica">Pública</option>
                                    <option value="privada">Privada</option>
                                </select>
                                <svg className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-texto-suave" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                            </div>
                            <p className="text-cuerpo-sm text-texto-suave">Las públicas salen en la página principal; a las privadas solo se entra con código.</p>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="max" className="etiqueta">Máximo de usuarios</label>
                            <input id="max" type="number" min="2" max="10" inputMode="numeric" aria-invalid={estado === "max-usuarios"} className="campo" placeholder="Del 2 al 10" />
                        </div>

                        <button type="submit" className="btn-primario mt-2 w-full">Crear</button>
                        <a href="#/inicio" className="self-center rounded-sm px-2 py-1 text-cuerpo-sm text-texto-suave underline underline-offset-4 hover:text-texto">Cancelar</a>
                    </form>
                </section>
            </main>

            <BarraInferior activa="inicio" />
        </>
    );
}