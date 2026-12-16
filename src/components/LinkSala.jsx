export function LinkSala({ sala, usuarios, setError }) {
    const jugadores = sala.jugadores.map((id) =>
        usuarios.find((u) => u.id === id),
    );

    const llena = sala.max === sala.jugadores.length;

    return (
        <li className="rounded-md bg-superficie p-6">
            <p className="font-mono text-cuerpo-sm font-bold tracking-[0.2em] text-texto-suave">
                #{sala.codigo}
            </p>
            <h3 className="mt-1 font-display text-titulo-2">{sala.nombre}</h3>
            <div className="mt-4 flex items-center justify-between gap-4">
                <div>
                    <div className="flex items-center">
                        <div className="flex -space-x-2">
                            {jugadores.map((ply) => (
                                <span
                                    key={ply.id}
                                    className={`avatar h-8 w-8 ${ply.color} text-[12px] ring-2 ring-superficie`}
                                >
                                    {ply.nombre[0]}
                                    {ply.apellido[0]}
                                </span>
                            ))}
                        </div>
                    </div>
                    <p className="mt-1 text-cuerpo-sm text-texto-suave">
                        {sala.jugadores.length}/{sala.max} jugadores
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => {
                        if (llena) {
                            setError("sala-completa");
                            setTimeout(() => setError(""), 1500);
                            return;
                        }
                        window.location.hash = `#/sala/${sala.id}`;
                    }}
                    className="btn-secundario rounded-pill px-6 cursor-pointer"
                >
                    Unirse
                </button>
            </div>
        </li>
    );
}
