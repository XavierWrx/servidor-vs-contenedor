import * as http from "http";
import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url"; // importante para poder usar __dirname y __filename en ES Modules


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const Servidor = http.createServer((req: any , res:any) => {
    const archivo = path.join(__dirname, "..", "public", "index.html");

    //importamos libreria fs para leer el archivo
    fs.readFile(archivo, (error, contenido) => {
        if (error) {
            res.writeHead(404, { "Content-Type": "text/plain" })
            res.end("Archivo no encontrado");
        return;
        }   
        
    //todo saliio bien y solo calcula nada solo lee y entrega

    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(contenido);
    });
});

Servidor.listen(3005, () => console.log("Servidor escuchando en http://localhost:3005"))   