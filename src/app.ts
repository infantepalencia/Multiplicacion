import { yarg } from "./config/plugins/yargs.plugin";
import { ServidorApp } from "./presentacion/servidor-app";


(async()=> {  
    await main();
})();


async function main() {
    const { b:base, l:limite, s:showTable , n:nombreArchivo, d:destino } = yarg
    ServidorApp.run({base, limite, showTable, nombreArchivo, destino});
}

