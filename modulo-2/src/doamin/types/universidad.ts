export interface Esudiante{
    readonly id: string;
    nombre: string;
}

interface MatriculaActiva { tipo: "Activa"; asignaturas: string[];}
interface MatriculaSuspendida { tipo: "Suspendida"; motivo: string;}

export type EstadoMatricula= MatriculaActiva | MatriculaSuspendida;

export function generarReporte( estado: EstadoMatricula): string{
    switch (estado.tipo) {
        case "Activa":
            return `Cursando: ~{estado.asignatura.join(", ")}`;
        case "Suspendida": 
            return `Motivo de suspención: ~{estado.motivo}`;
        default:
            const _check: never = estado; 
            return _check; 
    }
}