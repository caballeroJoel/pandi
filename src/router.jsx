import { Indice } from "./components/Indice.jsx";
import { Login } from "./components/Login.jsx";
import { Registro } from "./components/Registro.jsx";
import { Inicio } from "./components/Inicio.jsx";
import { CrearSala } from "./components/CrearSala.jsx";
import { Sala } from "./components/Sala.jsx";
import { Amigos } from "./components/Amigos.jsx";
import { AnadirAmigo } from "./components/AnadirAmigo.jsx";
import { Usuario } from "./components/Usuario.jsx";
import { Admin } from "./components/Admin.jsx";
import { AdminUsuarios } from "./components/AdminUsuarios.jsx";

export function resolverRuta(hash) {
    const ruta = hash.slice(2).split("/");

    if (ruta[0] === '') {
        return <Indice />;
    }
    
    if (ruta[0] === "login") {
        return <Login estado={ruta[1]} />;
    }

    if (ruta[0] === "registro") {
        return <Registro estado={ruta[1]} />;
    }

    if (ruta[0] === "inicio") {
        return <Inicio estado={ruta[1]} />;
    }

    if (ruta[0] === "crear-sala") {
        return <CrearSala estado={ruta[1]} />;
    }

    if (ruta[0] === "sala") {
        return <Sala estado={ruta[1]} />;
    }

    if (ruta[0] === "amigos") {
        return <Amigos />;
    }

    if (ruta[0] === "anadir-amigo") {
        return <AnadirAmigo estado={ruta[1]} />;
    }

    if (ruta[0] === "usuario") {
        return <Usuario estado={ruta[1]} />;
    }

    if (ruta[0] === "admin") {
        return <Admin />;
    }

    if (ruta[0] === "admin-usuarios") {
        return <AdminUsuarios />;
    }
    
    return <Indice />;
}
