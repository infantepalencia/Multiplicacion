export interface CrearTablaUsoCasosDeUso {
    crear:( OpcionesDeRun: CrearTablaOptions) => string;
}

export interface CrearTablaOptions {
    base: number;
    limite: number; 
}

export class CrearTablaUso implements CrearTablaUsoCasosDeUso {
    constructor(
        /** 
         * Inyección de dependencias si es necesario
         */
    ) {}
    
    crear({base, limite}: CrearTablaOptions) {
        let cuerpo = '';
        for (let i = 1; i <= limite; i ++) {
            const resultado = base * i;
            cuerpo += `${base} x ${i} = ${resultado}\n`;
        }
        return cuerpo;
    }
}