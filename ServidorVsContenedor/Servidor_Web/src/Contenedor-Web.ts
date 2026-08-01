import * as http from "http";
import { URL } from "url";

const Contenedor = http.createServer((req, res) => {
    //esta es la ruta que se esta solicitando
    const url = new URL(req.url ?? "", `http://${req.headers.host}`);

    if (url.pathname === "/hora-saludo") {

        const nombre = url.searchParams.get("nombre") ?? "Invitado";
        const hora = new Date().getHours();

        // Operador ternario para determinar el saludo según la hora
        const saludo = hora < 12 ? "Buenos Dias"
            : hora < 19 ? "Buenas Tardes" : "Buenas Noches";

        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(`<h1>${saludo} ,${nombre}</h1>`);
        return;
    }

        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Ruta no encontrada");
});

Contenedor.listen(3006, () => console.log("Contenedor escuchando en http://localhost:3006"));