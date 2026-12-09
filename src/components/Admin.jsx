const salas = [
    { id: 1, nombre: "Sala de Paco Sanz", jugadores: "6/8", tiempo: "2:48" },
    { id: 2, nombre: "Viernes de trivial", jugadores: "2/4", tiempo: "0:35" },
    { id: 3, nombre: "Los de clase", jugadores: "8/8", tiempo: "12:10" },
    { id: 4, nombre: "Sala de Joel", jugadores: "4/10", tiempo: "5:02" },
];

export function Admin() {
    return (
        <main className="mx-auto max-w-3xl px-6 py-8">
            <header className="mb-6 flex items-center justify-between">
                <p className="font-display text-titulo-2 text-lima">Quedada</p>
                <span className="etiqueta">Admin</span>
            </header>

            <section className="rounded-md bg-superficie">
                <nav className="flex gap-6 px-6 pt-4">
                    <a href="#/admin" className="border-b-2 border-lima pb-2 font-semibold text-lima">Salas</a>
                    <a href="#/admin-usuarios" className="border-b-2 border-transparent pb-2 font-semibold text-texto-suave hover:text-texto">Usuarios</a>
                </nav>

                <hr className="border-linea" />

                <div className="overflow-x-auto p-6">
                    <h1 className="mb-6 font-display text-titulo-1">Salas</h1>

                    <table className="w-full text-left">
                        <thead>
                            <tr className="etiqueta">
                                <th className="p-2">ID</th>
                                <th className="p-2">Nombre</th>
                                <th className="p-2">Jugadores</th>
                                <th className="p-2">Tiempo</th>
                                <th className="p-2">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {salas.map((sala) => (
                                <tr key={sala.id} className="border-t border-linea">
                                    <td className="p-2 text-texto-suave">{sala.id}</td>
                                    <td className="p-2 font-medium">{sala.nombre}</td>
                                    <td className="p-2">{sala.jugadores}</td>
                                    <td className="p-2">{sala.tiempo}</td>
                                    <td className="p-2">
                                        <a href="#/sala" className="mr-4 text-cielo hover:underline">Ver</a>
                                        <button type="button" className="text-peligro hover:underline">Eliminar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    );
}