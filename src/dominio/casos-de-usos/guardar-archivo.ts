import fs from "fs";
export interface GuardarTablaDTO {
    guardar: (optionesDeUso: GuardarTablaOptions) => boolean;
}

export interface GuardarTablaOptions {
    contenido: string;
    destino?: string; 
    nombreArchivo?: string;
}

export class GuardarTabla implements GuardarTablaDTO {
    constructor() {
    }
    guardar({
          contenido,
          destino,
          nombreArchivo
    }: GuardarTablaOptions): boolean {
        try {
            fs.mkdirSync(destino!, { recursive: true });
            fs.writeFileSync(`${destino}/${nombreArchivo}`, contenido);
            return true;
        } catch (error) {
            console.error(error);
            return false;
        }
    }
}