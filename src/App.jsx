import { useEffect, useState } from "react";
import { resolverRuta } from "./router";

function App() {
    const [hash, setHash] = useState(window.location.hash);

    useEffect(() => {
        const actualizar = () => setHash(window.location.hash);
        window.addEventListener("hashchange", actualizar);
        return () => window.removeEventListener("hashchange", actualizar);
    }, []);

    return (
        <div className="min-h-screen bg-fondo font-sans text-cuerpo text-texto antialiased">
            { resolverRuta(hash) }
        </div>
    );
}

export default App;
