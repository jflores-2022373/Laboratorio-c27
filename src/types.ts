// src/types.ts

export type Prioridad = 'baja' | 'media' | 'alta';

export type EstadoIncidente = 'abierto' | 'en progreso' | 'resuelto';

export interface Incidente {
    readonly id: string;
    titulo: string;
    descripcion: string;
    reportadoPor: string;
    prioridad: Prioridad;
    estado: EstadoIncidente;
    fechaCreacion: Date;
}

export interface ReporteDashboard {
    totalTickets: number;

    porEstado: {
        abiertos: number;
        enProgreso: number;
        resueltos: number;
    };

    porPrioridad: {
        baja: number;
        media: number;
        alta: number;
    };
}