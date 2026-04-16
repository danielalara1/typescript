export function calcularMedia(datos: number[]): number | null {
    if(datos.length === 0 ) return null;
    const suma = datos.reduce((acc, curr) => acc + curr, 0);
    return suma /datos.length;
}

export function filtrarAtipicos(datos: number[], limite: number): number[] {
    return datos.filter(valor => Math.abs(valor) <=limite);
}