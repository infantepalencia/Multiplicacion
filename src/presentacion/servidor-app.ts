import { CrearTablaUso } from "../dominio/casos-de-usos/crear-tabla-uso";
import { GuardarTabla } from "../dominio/casos-de-usos/guardar-archivo";

interface OpcionesDeRun {
    base: number;
    limite: number;
    showTable: boolean;
    nombreArchivo: string;
    destino: string;
}



export class ServidorApp {
    constructor() {
    }
    static run({base, limite, showTable, nombreArchivo, destino}: OpcionesDeRun) {
        console.log('Servidor corriendo...');

        const tabla = new CrearTablaUso().crear({base, limite});

        const archivoCreado = new GuardarTabla().guardar({ contenido: tabla, nombreArchivo, destino });
        
        if (showTable) console.log(tabla);
        (archivoCreado) ? console.log('Archivo creado') 
        : console.error('Error al crear el archivo');
    }
}