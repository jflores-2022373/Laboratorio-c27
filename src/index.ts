import { GestionIncidentes } from './database.js';
import type { Prioridad, EstadoIncidente } from './types.js';
import * as readline from 'readline';

const sistema = new GestionIncidentes();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const pausar = (): Promise<void> => {
    return new Promise(resolve => {
        rl.question('\nPresiona Enter para continuar...', () => resolve());
    });
};

function pedirTexto(pregunta: string): Promise<string> {
    return new Promise(resolve => {
        rl.question(pregunta, respuesta => resolve(respuesta.trim()));
    });
}

const ticket1 = sistema.crearIncidente(
    'PC de escritorio pantalla negra',
    'Al encender la computadora en el Aula 102, no da video.',
    'Maestro Rodolfo Silva',
    'alta'
);

const ticket2 = sistema.crearIncidente(
    'Mouse dañado en fila C',
    'El click izquierdo se queda trabado físicamente.',
    'Alumno Carlos Mendoza',
    'baja'
);

const ticket3 = sistema.crearIncidente(
    'Servidor local lento',
    'Las peticiones de red tardan más de 10 segundos.',
    'Ingeniero de Guardia',
    'alta'
);

const ticket4 = sistema.crearIncidente(
    'Actualizar NetBeans en laboratorio',
    'Falta la última versión del IDE para la clase.',
    'Maestra Elena Rostova',
    'media'
);

const ticket5 = sistema.crearIncidente(
    'Teclado no reconoce teclas',
    'Fila completa de letras no responde en máquina 12.',
    'Alumno Jeshua',
    'baja'
);

sistema.actualizarEstado(ticket1.id, 'en progreso');
sistema.actualizarEstado(ticket3.id, 'en progreso');
sistema.actualizarEstado(ticket4.id, 'resuelto');

async function menuPrincipal() {
    while (true) {
        console.clear();

        console.log('============================================================');
        console.log('          LABORATORIO C27 - Control de Incidentes           ');
        console.log('============================================================\n');

        console.log('[1] Crear nuevo ticket');
        console.log('[2] Ver dashboard');
        console.log('[3] Ver incidentes');
        console.log('[4] Actualizar estado');
        console.log('[5] Salir');

        const opcion = await pedirTexto('\nElige una opción: ');

        console.clear();

        if (opcion === '1') {
            await menuCrearIncidente();
            await pausar();
        } else if (opcion === '2') {
            mostrarDashboard();
            await pausar();
        } else if (opcion === '3') {
            mostrarTablaIncidentes();
            await pausar();
        } else if (opcion === '4') {
            await menuActualizarEstado();
            await pausar();
        } else if (opcion === '5') {
            console.log('Saliendo del sistema...');
            rl.close();
            break;
        }
    }
}

async function menuCrearIncidente() {
    console.log('NUEVO INCIDENTE\n');

    const titulo = await pedirTexto('Titulo: ');
    const descripcion = await pedirTexto('Descripcion: ');
    const reportadoPor = await pedirTexto('Reportado por: ');

    console.log('\n1. Baja');
    console.log('2. Media');
    console.log('3. Alta');

    let opcion = await pedirTexto('Prioridad: ');

    while (opcion !== '1' && opcion !== '2' && opcion !== '3') {
        opcion = await pedirTexto('Ingresa 1, 2 o 3: ');
    }

    let prioridad: Prioridad = 'baja';

    if (opcion === '2') prioridad = 'media';
    if (opcion === '3') prioridad = 'alta';

    const ticket = sistema.crearIncidente(
        titulo,
        descripcion,
        reportadoPor,
        prioridad
    );

    console.log(`\nTicket creado: ${ticket.id}`);
}

function mostrarDashboard() {
    const reporte = sistema.generarReporteDashboard();

    console.log('================ DASHBOARD ================');
    console.log(`Total: ${reporte.totalTickets}`);
    console.log(`Abiertos: ${reporte.porEstado.abiertos}`);
    console.log(`En progreso: ${reporte.porEstado.enProgreso}`);
    console.log(`Resueltos: ${reporte.porEstado.resueltos}`);
    console.log(`Alta: ${reporte.porPrioridad.alta}`);
    console.log(`Media: ${reporte.porPrioridad.media}`);
    console.log(`Baja: ${reporte.porPrioridad.baja}`);
}

function mostrarTablaIncidentes() {
    const incidentes = sistema.obtenerTodosLosIncidentes();

    incidentes.forEach(ticket => {
        console.log(`\n${ticket.titulo}`);
        console.log(`ID: ${ticket.id}`);
        console.log(`Estado: ${ticket.estado}`);
        console.log(`Prioridad: ${ticket.prioridad}`);
        console.log(`Reportado por: ${ticket.reportadoPor}`);
    });
}

async function menuActualizarEstado() {
    const id = await pedirTexto('ID del ticket: ');

    console.log('1. abierto');
    console.log('2. en progreso');
    console.log('3. resuelto');

    const opcion = await pedirTexto('Opción: ');

    let nuevoEstado: EstadoIncidente = 'abierto';

    if (opcion === '2') nuevoEstado = 'en progreso';
    if (opcion === '3') nuevoEstado = 'resuelto';

    const actualizado = sistema.actualizarEstado(id, nuevoEstado);

    if (actualizado) {
        console.log('Estado actualizado.');
    } else {
        console.log('No se encontró el ticket.');
    }
}

menuPrincipal();