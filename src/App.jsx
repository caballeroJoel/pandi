import { useEffect, useState } from "react";
import { resolverRuta } from "./router";
import { v4 as uuidv4 } from "uuid";

const usuariosDef = [
    {
        id: "u1",
        nombre: "Joel",
        apellido: "Caballero",
        username: "joel123",
        correo: "j",
        passwd: "j",
        color: "bg-coral",
    },
    {
        id: "u2",
        nombre: "Joel",
        apellido: "Caballero",
        username: "joel123",
        correo: "joel@example.com",
        passwd: "123456",
        color: "bg-coral",
    },
    {
        id: "u3",
        nombre: "Ana",
        apellido: "Perez",
        username: "ana456",
        correo: "ana@example.com",
        passwd: "123456",
        color: "bg-lima",
    },
    {
        id: "u4",
        nombre: "Paco",
        apellido: "Sanz",
        username: "paco4",
        correo: "paco@example.com",
        passwd: "123456",
        color: "bg-coral",
    },
    {
        id: "u5",
        nombre: "Amanda",
        apellido: "Moreno",
        username: "amanda5",
        correo: "amanda@example.com",
        passwd: "123456",
        color: "bg-lima",
    },
    {
        id: "u6",
        nombre: "Laura",
        apellido: "Ruiz",
        username: "laura6",
        correo: "laura@example.com",
        passwd: "123456",
        color: "bg-cielo",
    },
    {
        id: "u7",
        nombre: "Rosa",
        apellido: "Gil",
        username: "rosa7",
        correo: "rosa@example.com",
        passwd: "123456",
        color: "bg-cielo",
    },
    {
        id: "u8",
        nombre: "Eva",
        apellido: "Blanco",
        username: "eva8",
        correo: "eva@example.com",
        passwd: "123456",
        color: "bg-coral",
    },
    {
        id: "u9",
        nombre: "Carlos",
        apellido: "Serra",
        username: "carlos9",
        correo: "carlos@example.com",
        passwd: "123456",
        color: "bg-lima",
    },
    {
        id: "u10",
        nombre: "Pablo",
        apellido: "Lara",
        username: "pablo10",
        correo: "pablo@example.com",
        passwd: "123456",
        color: "bg-texto",
    },
    {
        id: "u11",
        nombre: "Andrea",
        apellido: "Navarro",
        username: "andrea11",
        correo: "andrea@example.com",
        passwd: "123456",
        color: "bg-cielo",
    },
    {
        id: "u12",
        nombre: "David",
        apellido: "Molina",
        username: "david12",
        correo: "david@example.com",
        passwd: "123456",
        color: "bg-coral",
    },
    {
        id: "u13",
        nombre: "Irene",
        apellido: "Gomez",
        username: "irene13",
        correo: "irene@example.com",
        passwd: "123456",
        color: "bg-lima",
    },
];

const salasDef = [
    {
        id: uuidv4(),
        nombre: "Sala de Paco",
        codigo: "K7PQ2M",
        privacidad: "publica",
        max: 10,
        jugadores: ["u4", "u5", "u6"],
    },
    {
        id: uuidv4(),
        nombre: "Viernes de trivial",
        codigo: "H4WN8T",
        privacidad: "publica",
        max: 4,
        jugadores: ["u7", "u8"],
    },
    {
        id: uuidv4(),
        nombre: "Los de clase",
        codigo: "R2XD9F",
        privacidad: "publica",
        max: 4,
        jugadores: ["u9", "u10", "u11", "u12"],
    },
    {
        id: uuidv4(),
        nombre: "Sala secreta",
        codigo: "M3TB6Z",
        privacidad: "privada",
        max: 6,
        jugadores: ["u13"],
    },
];

function App() {
    const [user, setUser] = useState();
    const [usuarios, setUsuarios] = useState(usuariosDef);
    const [salas, setSalas] = useState(salasDef);
    const [loged, setLoged] = useState(false);
    const [hash, setHash] = useState(window.location.hash);

    useEffect(() => {
        const actualizar = () => setHash(window.location.hash);
        window.addEventListener("hashchange", actualizar);
        return () => window.removeEventListener("hashchange", actualizar);
    }, []);

    return (
        <div className="min-h-screen bg-fondo font-sans text-cuerpo text-texto antialiased">
            {resolverRuta(
                hash,
                loged,
                setLoged,
                usuarios,
                setUsuarios,
                user,
                setUser,
                salas,
                setSalas,
            )}
        </div>
    );
}

export default App;
