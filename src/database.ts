// src/database.ts

import type {
    Incidente,
    Prioridad,
    EstadoIncidente,
    ReporteDashboard
} from './types.js';

import { randomUUID } from 'crypto';

export class GestionIncidentes {

    private bdIncidentes: Incidente[] = [];

    private generarIdUnico(): string {
        return `INC-${randomUUID()}`;
    }

    public crearIncidente(
        titulo: string,
        descripcion: string,
        reportadoPor: string,
        prioridad: Prioridad
    ): Incidente {

        const incidente: Incidente = {
            id: this.generarIdUnico(),
            titulo,
            descripcion,
            reportadoPor,
            prioridad,
            estado: 'abierto',
            fechaCreacion: new Date()
        };

        this.bdIncidentes.push(incidente);

        return incidente;
    }

    public actualizarEstado(
        id: string,
        nuevoEstado: EstadoIncidente
    ): boolean {

        const incidente = this.bdIncidentes.find(
            item => item.id === id
        );

        if (!incidente) {
            return false;
        }

        incidente.estado = nuevoEstado;

        return true;
    }

    public obtenerTodosLosIncidentes(): Incidente[] {
        return [...this.bdIncidentes];
    }

    public generarReporteDashboard(): ReporteDashboard {

        const reporte: ReporteDashboard = {
            totalTickets: this.bdIncidentes.length,
            porEstado: {
                abiertos: 0,
                enProgreso: 0,
                resueltos: 0
            },
            porPrioridad: {
                baja: 0,
                media: 0,
                alta: 0
            }
        };

        this.bdIncidentes.forEach(ticket => {

            if (ticket.estado === 'abierto') {
                reporte.porEstado.abiertos++;
            } else if (ticket.estado === 'en progreso') {
                reporte.porEstado.enProgreso++;
            } else {
                reporte.porEstado.resueltos++;
            }

            if (ticket.prioridad === 'baja') {
                reporte.porPrioridad.baja++;
            } else if (ticket.prioridad === 'media') {
                reporte.porPrioridad.media++;
            } else {
                reporte.porPrioridad.alta++;
            }
        });

        return reporte;
    }
}