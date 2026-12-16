import { useEffect, useState } from "react";
import { resolverRuta } from "./router";

const usuariosDef = [
    {
        nombre: "Joel",
        username: "joel123",
        correo: "joel@example.com",
        passwd: "123456",
    },
    {
        nombre: "Ana",
        username: "ana456",
        correo: "ana@example.com",
        passwd: "123456",
    },
];

function App() {
    const [user, setUser] = useState(null);
    const [usuarios, setUsuarios] = useState(usuariosDef);
    const [loged, setLoged] = useState(false);
    const [hash, setHash] = useState(window.location.hash);

    useEffect(() => {
        const actualizar = () => setHash(window.location.hash);
        window.addEventListener("hashchange", actualizar);
        return () => window.removeEventListener("hashchange", actualizar);
    }, []);

    return (
        <div className="min-h-screen bg-fondo font-sans text-cuerpo text-texto antialiased">
            {resolverRuta(hash, loged, setLoged, usuarios, setUsuarios, setUser)}
        </div>
    );
}

export default App;
