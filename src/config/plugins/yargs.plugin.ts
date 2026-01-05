import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

export const yarg = yargs(hideBin(process.argv))
    .options('b',{
        alias: 'base',
        type: 'number',
        demandOption: true,
        describe: 'Es la base de la tabla de multiplicar'
    })
    .options('l',{
        alias: 'limite',
        type: 'number',
        default: 10,
        describe: 'Limite de la tabla de multiplicar'})
    .option('s',{
        alias: 'show',
        type: 'boolean',
        default: false,
        describe: 'Muestra la tabla en consola'})
       .check((argv, options) => {
            if (argv.b < 1) throw 'La base tiene que ser un número mayor a 1' ;
            return true;
        })
    .options('n',{
        alias: 'nombre',
        type: 'string',
        default: 'table de base.txt',
        describe: 'Nombre del archivo de salida'
        })
    .options('d',{
        alias: 'destino',
        type: 'string',
        default: 'salida',
        describe: 'Directorio de salida'
        })
    .parseSync();