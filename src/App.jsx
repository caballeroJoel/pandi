import { useEffect, useState } from "react";
import { resolverRuta } from "./router";

function App() {
    const [user, setUser] = useState(null);
    const [loged, setLoged] = useState(false);
    const [hash, setHash] = useState(window.location.hash);

    const usuarios = [
        {
            nombre: "Joel",
            correo: "joel@example.com",
            passwd: "123456",
        },
        {
            nombre: "Ana",
            correo: "ana@example.com",
            passwd: "123456",
        },
    ];

    useEffect(() => {
        const actualizar = () => setHash(window.location.hash);
        window.addEventListener("hashchange", actualizar);
        return () => window.removeEventListener("hashchange", actualizar);
    }, []);

    return (
        <div className="min-h-screen bg-fondo font-sans text-cuerpo text-texto antialiased">
            {resolverRuta(hash, loged, setLoged, usuarios, setUser)}
        </div>
    );
}

export default App;
