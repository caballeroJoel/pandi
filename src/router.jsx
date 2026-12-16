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
import { Error404 } from "./components/Error404.jsx";

export function resolverRuta(hash, loged, setLoged, usuarios, setUsuarios, user, setUser, salas, setSalas) {
    const ruta = hash.slice(2).split("/");

    if (!loged) {
        if (ruta[0] === "login") {
            return <Login setLoged={setLoged} usuarios={usuarios} setUser={setUser} />;
        }
        if (ruta[0] === "registro") {
            return <Registro setLoged={setLoged} usuarios={usuarios} setUsuarios={setUsuarios} setUser={setUser} />;
        }
        window.location.hash = "#/error404";
        return <Error404 from="login" />;
    }

    if (ruta[0] === "" || ruta[0] === "inicio") {
        window.location.hash = "#/inicio";
        return <Inicio user={user} salas={salas} usuarios={usuarios}/>;
    }
    if (ruta[0] === "crear-sala") {
        return <CrearSala></CrearSala>
    }

    return <Error404 from="" />;
}
