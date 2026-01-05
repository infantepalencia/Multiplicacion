import fs from 'fs';
import {yarg} from "./config/plugins/yargs.plugin";
const {b: base,l: limite, s: showTable} = yarg;


let cuerpo = '';
const encabezado = (`
=====================
  Table de ${base}
=====================\n
`);

for (let i = 1; i <= limite; i ++) {
  const resultado = base * i;
  cuerpo += `${base} x ${i} = ${resultado}\n`;
}

const tabla = encabezado + cuerpo;

if ( showTable) { 
  console.log(tabla);
};

const salidaPath = `./salida`;
if (!fs.existsSync(salidaPath)){
  fs.mkdirSync(salidaPath, { recursive: true });
 }
fs.writeFileSync(`./salida/table-${base}.txt`, encabezado + cuerpo);
console.log('Archivo creado');


