import { calcularMedia, filtrarAtipicos} from "./math-utils.js"

const datos = [10,20, 30, 100, 15];
const media = calcularMedia(datos); 
const limpios = filtrarAtipicos(datos, 50);

console.log(`Media: ${media}`);
console.log(`Datos sincalores atípicos: ~{limpios}`);