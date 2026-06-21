import { Turno } from '@/utils/types/Turno';

export const turnosEj: Turno[] = [
	{
		id: 'turno-001',
		fechaHora: '2026-10-25T22:00:00Z',
		estado: 'confirmado',
		costoBase: 10000,
		costo: 10000,
		nivelCobertura: 'total',
		propuestasFecha: [{
			id: 'p-01',
			cerrado: false,
			aceptado: false,
			propuestoPor: { id: 'usr-pac-1', nombreUsuario: 'patrick_star', password: '***' },
			confirmador: { id: 'usr-med-1', nombreUsuario: 'dr_bob', password: '***' },
			fechaPropuesta: '2026-10-26T22:00:00Z'
		}, {
			id: 'p-02',
			cerrado: false,
			aceptado: false,
			propuestoPor: { id: 'usr-med-1', nombreUsuario: 'dr_bob', password: '***' },
			confirmador: { id: 'usr-pac-1', nombreUsuario: 'patrick_star', password: '***' },
			fechaPropuesta: '2026-10-27T18:00:00Z'
		}],

		// --- DATOS DEL MÉDICO ---
		medico: {
			id: 'med-001',
			matricula: 'MN-98765',
			nombre: 'Dr. Bob',
			usuario: { id: 'usr-med-1', nombreUsuario: 'dr_bob', password: '***' },
			especialidad: [
				{ id: 'esp-1', nombre: 'Traumatología', duracionTurnoEnMins: 30, costoConsutla: 8000 }
			],
			practicas: [
				{
					id: 'prac-1',
					codigo: 'TRM-01',
					nombre: 'Consulta Traumatológica General',
					duracionTurnoEnMins: 30,
					costo: 10000
				}
			],
			sedes: [
				{ id: 'sede-1', nombre: 'Clínica Fondo de Bikini', direccion: 'Calle 123' }
			],
			disponibilidadHoraria: ['LUNES', 'MIERCOLES', 'VIERNES']
		},

		// --- DATOS DEL PACIENTE ---
		paciente: {
			id: 'pac-001',
			dni: '12345678',
			nombre: 'Patrick',
			usuario: { id: 'usr-pac-1', nombreUsuario: 'patrick_star', password: '***' },
			obraSocial: { id: 'os-1', nombre: 'OSDE 210' }
		},

		// --- DATOS DE LA SEDE Y PRÁCTICA ---
		sede: { id: 'sede-1', nombre: 'Clínica Fondo de Bikini', direccion: 'Calle 123' },
		practica: {
			id: 'prac-1',
			codigo: 'TRM-01',
			nombre: 'Consulta Traumatológica General',
			duracionTurnoEnMins: 30,
			costo: 10000
		},

		especialidad: null as any,

		// --- EL NUEVO HISTORIAL DE ESTADOS (AUDITORÍA) ---
		historialEstado: [
			{
				fechaHoraIngreso: '2026-10-20T08:00:00Z',
				estado: 'disponible',
				usuario: { id: 'usr-admin', nombreUsuario: 'admin_agenda', password: '***' },
				motivo: 'Apertura de agenda mensual',
				turno: null as any // Rompemos la referencia circular para el mock
			},
			{
				fechaHoraIngreso: '2026-10-22T15:30:00Z',
				estado: 'reservado',
				usuario: { id: 'usr-pac-1', nombreUsuario: 'patrick_star', password: '***' },
				motivo: 'Reserva desde portal web paciente',
				turno: null as any
			},
			{
				fechaHoraIngreso: '2026-10-23T10:00:00Z',
				estado: 'confirmado',
				usuario: { id: 'usr-sys', nombreUsuario: 'sistema_pagos', password: '***' },
				motivo: 'Pago de consulta acreditado',
				turno: null as any
			}
		]
	},
	{
		id: 'turno-002',
		fechaHora: '2026-11-10T14:30:00Z',
		estado: 'cancelado',
		costoBase: 15000,
		costo: 15000,
		nivelCobertura: 'parcial',
		propuestasFecha: [],

		// --- DATOS DEL MÉDICO ---
		medico: {
			id: 'med-002',
			matricula: 'MN-54321',
			nombre: 'Dra. Ana Martínez',
			usuario: { id: 'usr-med-2', nombreUsuario: 'dra_martinez', password: '***' },
			especialidad: [
				{ id: 'esp-2', nombre: 'Cardiología', duracionTurnoEnMins: 45, costoConsutla: 12000 }
			],
			practicas: [
				{
					id: 'prac-2',
					codigo: 'CAR-03',
					nombre: 'Electrocardiograma de control',
					duracionTurnoEnMins: 45,
					costo: 15000
				}
			],

			sedes: [
				{ id: 'sede-2', nombre: 'Centro Médico Central', direccion: 'Av. Corrientes 456' }
			],
			disponibilidadHoraria: ['MARTES', 'JUEVES']
		},

		// --- DATOS DEL PACIENTE ---
		paciente: {
			id: 'pac-002',
			dni: '23456789',
			nombre: 'Carlos López',
			usuario: { id: 'usr-pac-2', nombreUsuario: 'carlos_l', password: '***' },
			obraSocial: { id: 'os-2', nombre: 'Swiss Medical' }
		},

		// --- DATOS DE LA SEDE Y PRÁCTICA ---
		sede: { id: 'sede-2', nombre: 'Centro Médico Central', direccion: 'Av. Corrientes 456' },
		practica: {
			id: 'prac-2',
			codigo: 'CAR-03',
			nombre: 'Electrocardiograma de control',
			duracionTurnoEnMins: 45,
			costo: 15000
		},

		especialidad: null as any,

		// --- HISTORIAL DE ESTADOS ---
		historialEstado: [
			{
				fechaHoraIngreso: '2026-11-01T09:00:00Z',
				estado: 'disponible',
				usuario: { id: 'usr-admin', nombreUsuario: 'admin_agenda', password: '***' },
				motivo: 'Apertura de agenda',
				turno: null as any
			},
			{
				fechaHoraIngreso: '2026-11-05T11:15:00Z',
				estado: 'reservado',
				usuario: { id: 'usr-pac-2', nombreUsuario: 'carlos_l', password: '***' },
				motivo: 'Reserva telefónica',
				turno: null as any
			},
			{
				fechaHoraIngreso: '2026-11-09T18:45:00Z',
				estado: 'cancelado',
				usuario: { id: 'usr-pac-2', nombreUsuario: 'carlos_l', password: '***' },
				motivo: 'El paciente reportó problemas de salud familiares',
				turno: null as any
			}
		]
	},
	{
		id: 'turno-003',
		fechaHora: '2026-12-05T10:00:00Z',
		estado: 'realizado',
		costoBase: 8000,
		costo: 8000,
		nivelCobertura: 'no_cubierta',
		propuestasFecha: [],

		// --- DATOS DEL MÉDICO ---
		medico: {
			id: 'med-003',
			matricula: 'MN-11223',
			nombre: 'Dr. Martín Suárez',
			usuario: { id: 'usr-med-3', nombreUsuario: 'dr_suarez', password: '***' },
			especialidad: [
				{ id: 'esp-3', nombre: 'Odontología', duracionTurnoEnMins: 60, costoConsutla: 8000 }
			],
			practicas: [
				{
					id: 'prac-3',
					codigo: 'ODO-01',
					nombre: 'Limpieza dental y control',
					duracionTurnoEnMins: 60,
					costo: 8000
				}
			],
			sedes: [
				{ id: 'sede-3', nombre: 'Consultorios Norte', direccion: 'Cabildo 789' }
			],
			disponibilidadHoraria: ['LUNES', 'MIERCOLES', 'VIERNES']
		},

		// --- DATOS DEL PACIENTE ---
		paciente: {
			id: 'pac-003',
			dni: '34567890',
			nombre: 'Laura Gómez',
			usuario: { id: 'usr-pac-3', nombreUsuario: 'laura_g', password: '***' },
			obraSocial: { id: 'os-3', nombre: 'Galeno' }
		},

		// --- DATOS DE LA SEDE Y PRÁCTICA ---
		sede: { id: 'sede-3', nombre: 'Consultorios Norte', direccion: 'Cabildo 789' },
		practica: {
			id: 'prac-3',
			codigo: 'ODO-01',
			nombre: 'Limpieza dental y control',
			duracionTurnoEnMins: 60,
			costo: 8000
		},

		especialidad: null as any,

		// --- HISTORIAL DE ESTADOS ---
		historialEstado: [
			{
				fechaHoraIngreso: '2026-11-20T08:00:00Z',
				estado: 'disponible',
				usuario: { id: 'usr-admin', nombreUsuario: 'admin_agenda', password: '***' },
				motivo: 'Apertura de agenda',
				turno: null as any
			},
			{
				fechaHoraIngreso: '2026-11-25T16:20:00Z',
				estado: 'reservado',
				usuario: { id: 'usr-pac-3', nombreUsuario: 'laura_g', password: '***' },
				motivo: 'Reserva por app móvil',
				turno: null as any
			},
			{
				fechaHoraIngreso: '2026-11-25T16:25:00Z',
				estado: 'confirmado',
				usuario: { id: 'usr-sys', nombreUsuario: 'sistema_pagos', password: '***' },
				motivo: 'Aprobación automática por Obra Social',
				turno: null as any
			},
			{
				fechaHoraIngreso: '2026-12-05T11:05:00Z',
				estado: 'realizado',
				usuario: { id: 'usr-med-3', nombreUsuario: 'dr_suarez', password: '***' },
				motivo: 'Atención finalizada satisfactoriamente',
				turno: null as any
			}
		]
	}
];
