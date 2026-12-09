import { BarraInferior } from "./BarraInferior";

const errores = {
    "codigo-invalido": "La sala con ese código no existe",
    "sala-cerrada": "Esta sala ya no está abierta",
    "sala-completa": "Esta sala ya está llena",
};

export function Inicio({ estado }) {
    const error = errores[estado];

    return (
        <>
            <main class="mx-auto max-w-md px-6 pb-32 pt-8">
                <header class="mb-6 flex items-center justify-between">
                    <p class="font-display text-titulo-2 text-lima">Quedada</p>
                    <span class="text-cuerpo-sm text-texto-suave">
                        Hola, Joel
                    </span>
                </header>

                <a href="#/crear-sala" class="btn-primario w-full">
                    <svg
                        class="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M5 12h14" />
                        <path d="M12 5v14" />
                    </svg>
                    Crear sala
                </a>

                <form class="mt-4" action="#/sala">
                    <label for="codigo" class="etiqueta mb-2 block">
                        Unirme con código
                    </label>
                    <div class="flex gap-2">
                        <div class="relative flex-1">
                            <span class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-texto-suave">
                                #
                            </span>
                            <input
                                id="codigo"
                                type="text"
                                maxlength="6"
                                autocomplete="off"
                                spellcheck="false"
                                class="campo pl-9 font-mono uppercase tracking-[0.2em]"
                                placeholder="K7PQ2M"
                            />
                        </div>
                        <button type="submit" class="btn-secundario">
                            Unirse
                        </button>
                    </div>

                    {error && (
                        <p className="animate-pop alerta alerta-error mt-2" role="alert">
                            <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 8v4" /><path d="M12 16h.01" /></svg>
                            {error}
                        </p>
                    )}
                </form>

                <section class="mt-8">
                    <h2 class="etiqueta mb-4">Salas públicas</h2>

                    <ul class="flex flex-col gap-4">
                        <li class="rounded-md bg-superficie p-6">
                            <p class="font-mono text-cuerpo-sm font-bold tracking-[0.2em] text-texto-suave">
                                #K7PQ2M
                            </p>
                            <h3 class="mt-1 font-display text-titulo-2">
                                Sala de Paco Sanz
                            </h3>
                            <div class="mt-4 flex items-center justify-between gap-4">
                                <div>
                                    <div class="flex items-center">
                                        <div class="flex -space-x-2">
                                            <span class="avatar h-8 w-8 bg-coral text-[12px] ring-2 ring-superficie">
                                                PS
                                            </span>
                                            <span class="avatar h-8 w-8 bg-lima text-[12px] ring-2 ring-superficie">
                                                AM
                                            </span>
                                            <span class="avatar h-8 w-8 bg-cielo text-[12px] ring-2 ring-superficie">
                                                LR
                                            </span>
                                            <span class="avatar h-8 w-8 bg-texto text-[12px] ring-2 ring-superficie">
                                                JC
                                            </span>
                                            <span class="avatar h-8 w-8 bg-lima text-[12px] ring-2 ring-superficie">
                                                MV
                                            </span>
                                        </div>
                                        <span class="ml-2 text-cuerpo-sm font-semibold text-texto-suave">
                                            +1
                                        </span>
                                    </div>
                                    <p class="mt-1 text-cuerpo-sm text-texto-suave">
                                        6/10 jugadores
                                    </p>
                                </div>
                                <a
                                    href="#/sala"
                                    class="btn-secundario rounded-pill px-6"
                                >
                                    Unirse
                                </a>
                            </div>
                        </li>

                        <li class="rounded-md bg-superficie p-6">
                            <p class="font-mono text-cuerpo-sm font-bold tracking-[0.2em] text-texto-suave">
                                #H4WN8T
                            </p>
                            <h3 class="mt-1 font-display text-titulo-2">
                                Viernes de trivial
                            </h3>
                            <div class="mt-4 flex items-center justify-between gap-4">
                                <div>
                                    <div class="flex -space-x-2">
                                        <span class="avatar h-8 w-8 bg-cielo text-[12px] ring-2 ring-superficie">
                                            RG
                                        </span>
                                        <span class="avatar h-8 w-8 bg-coral text-[12px] ring-2 ring-superficie">
                                            EB
                                        </span>
                                    </div>
                                    <p class="mt-1 text-cuerpo-sm text-texto-suave">
                                        2/4 jugadores
                                    </p>
                                </div>
                                <a
                                    href="#/sala"
                                    class="btn-secundario rounded-pill px-6"
                                >
                                    Unirse
                                </a>
                            </div>
                        </li>

                        <li class="rounded-md bg-superficie p-6">
                            <p class="font-mono text-cuerpo-sm font-bold tracking-[0.2em] text-texto-suave">
                                #R2XD9F
                            </p>
                            <h3 class="mt-1 font-display text-titulo-2">
                                Los de clase
                            </h3>
                            <div class="mt-4 flex items-center justify-between gap-4">
                                <div>
                                    <div class="flex items-center">
                                        <div class="flex -space-x-2">
                                            <span class="avatar h-8 w-8 bg-lima text-[12px] ring-2 ring-superficie">
                                                CS
                                            </span>
                                            <span class="avatar h-8 w-8 bg-texto text-[12px] ring-2 ring-superficie">
                                                PL
                                            </span>
                                            <span class="avatar h-8 w-8 bg-cielo text-[12px] ring-2 ring-superficie">
                                                AN
                                            </span>
                                            <span class="avatar h-8 w-8 bg-coral text-[12px] ring-2 ring-superficie">
                                                DM
                                            </span>
                                            <span class="avatar h-8 w-8 bg-lima text-[12px] ring-2 ring-superficie">
                                                IG
                                            </span>
                                        </div>
                                        <span class="ml-2 text-cuerpo-sm font-semibold text-texto-suave">
                                            +3
                                        </span>
                                    </div>
                                    <p class="mt-1 text-cuerpo-sm text-texto-suave">
                                        8/8 · Sala llena
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    class="btn-secundario rounded-pill px-6"
                                    disabled
                                >
                                    Unirse
                                </button>
                            </div>
                        </li>
                    </ul>
                </section>
            </main>

            <BarraInferior activa="inicio" />
        </>
    );
}
