const usuarios = [
    { id: 1, username: "joelcab", nombre: "Joel Caballero Lucia", email: "joel@correo.com" },
    { id: 2, username: "paco_sanz", nombre: "Paco Sanz", email: "paco@correo.com" },
    { id: 3, username: "maria07", nombre: "María Vidal", email: "maria07@correo.com" },
    { id: 4, username: "rajoy87", nombre: "Raúl Gómez", email: "raul@correo.com" },
];

export function AdminUsuarios() {
    return (
        <main className="mx-auto max-w-3xl px-6 py-8">
            <header className="mb-6 flex items-center justify-between">
                <p className="font-display text-titulo-2 text-lima">Quedada</p>
                <span className="etiqueta">Admin</span>
            </header>

            <section className="rounded-md bg-superficie">
                <nav className="flex gap-6 px-6 pt-4">
                    <a href="#/admin" className="border-b-2 border-transparent pb-2 font-semibold text-texto-suave hover:text-texto">Salas</a>
                    <a href="#/admin-usuarios" className="border-b-2 border-lima pb-2 font-semibold text-lima">Usuarios</a>
                </nav>

                <hr className="border-linea" />

                <div className="overflow-x-auto p-6">
                    <h1 className="mb-6 font-display text-titulo-1">Usuarios</h1>

                    <table className="w-full text-left">
                        <thead>
                            <tr className="etiqueta">
                                <th className="p-2">ID</th>
                                <th className="p-2">Username</th>
                                <th className="p-2">Nombre</th>
                                <th className="p-2">Email</th>
                                <th className="p-2">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {usuarios.map((usuario) => (
                                <tr key={usuario.id} className="border-t border-linea">
                                    <td className="p-2 text-texto-suave">{usuario.id}</td>
                                    <td className="p-2 font-medium">{usuario.username}</td>
                                    <td className="p-2">{usuario.nombre}</td>
                                    <td className="p-2 text-texto-suave">{usuario.email}</td>
                                    <td className="p-2">
                                        <a href="#/usuario" className="mr-4 text-cielo hover:underline">Ver</a>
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