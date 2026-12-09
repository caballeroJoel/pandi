const pantallas = [
    { ruta: "login", titulo: "Login", estados: ["ok", "incorrecto"] },
    { ruta: "registro", titulo: "Registro", estados: ["correo-registrado", "username-no-disponible", "pass-corta", "pass-no-coinciden"] },
    { ruta: "inicio", titulo: "Página principal", estados: ["codigo-invalido", "sala-cerrada", "sala-completa"] },
    { ruta: "crear-sala", titulo: "Creación de sala", estados: ["nombre-vacio", "privacidad", "max-usuarios"] },
    { ruta: "sala", titulo: "Sala de juego", estados: ["modal-salir", "modal-eliminar"] },
    { ruta: "amigos", titulo: "Amigos", estados: [] },
    { ruta: "anadir-amigo", titulo: "Añadir amigo", estados: ["sin-resultados"] },
    { ruta: "usuario", titulo: "Usuario", estados: ["correo-enviado"] },
    { ruta: "admin", titulo: "Admin · Salas", estados: ["modal-eliminar"] },
    { ruta: "admin-usuarios", titulo: "Admin · Usuarios", estados: ["modal-eliminar"] },
];

export function Indice() {
    return (
        <main className="mx-auto max-w-md px-6 py-8">
            <h1 className="font-display text-titulo-1 text-lima">Quedada</h1>
            <p className="mt-2 text-cuerpo-sm text-texto-suave">Índice de pantallas y estados.</p>

            <ul className="mt-8 flex flex-col gap-4">
                {
                    pantallas.map(({ ruta, titulo, estados }) => (
                        <li key={ruta} className="rounded-md bg-superficie p-6">
                            <a href={`#/${ruta}`} className="font-display text-titulo-2 hover:text-lima">
                                {titulo}
                            </a>
                            {estados.length > 0 && (
                                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-cuerpo-sm">
                                    {estados.map((estado) => (
                                        <a key={estado} href={`#/${ruta}/${estado}`} className="text-cielo hover:underline">
                                            {estado}
                                        </a>
                                    ))}
                                </p>
                            )}
                        </li>
                    ))
                }
            </ul>
        </main>
    );
}