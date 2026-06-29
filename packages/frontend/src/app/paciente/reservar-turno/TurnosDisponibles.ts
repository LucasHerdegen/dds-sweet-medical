import { Turno } from '@/utils/types/Turno';
export const TurnosDisponibles: Turno[] = [
	{
		id: 'turno01',
		fechaHora: '2026-10-26T09:00:00Z', // 9:00 AM
		estado: 'disponible',
		costoBase: 10000,
		costo: 10000,
		nivelCobertura: 'total',
		propuestasFecha: [],

		// --- MÉDICO ---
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
				{ id: 'sede-1', nombre: 'Clínica Fondo de Bikini', direccion: 'Calle Concha 123' }
			],
			disponibilidadHoraria: ['LUNES', 'MIERCOLES', 'VIERNES']
		},

		// --- PACIENTE (VACÍO PORQUE ESTÁ DISPONIBLE) ---
		paciente: null as any,

		// --- SEDE Y PRÁCTICA ---
		sede: { id: 'sede-1', nombre: 'Clínica Fondo de Bikini', direccion: 'Calle Concha 123' },
		practica: {
			id: 'prac-1',
			codigo: 'TRM-01',
			nombre: 'Consulta Traumatológica General',
			duracionTurnoEnMins: 30,
			costo: 10000
		},
		especialidad: null as any,

		// --- HISTORIAL (Solo tiene la creación del turno libre) ---
		historialEstados: [
			{
				fechaHoraIngreso: '2026-10-01T08:00:00Z',
				estado: 'disponible',
				usuario: { id: 'usr-admin', nombreUsuario: 'admin_agenda', password: '***' },
				motivo: 'Generación de agenda mensual',
				turno: null as any
			}
		]
	},
	{
		id: 'turno02',
		fechaHora: '2026-10-26T09:30:00Z', // 9:30 AM (El siguiente turno del Dr. Bob)
		estado: 'disponible',
		costoBase: 10000,
		costo: 10000,
		nivelCobertura: 'parcial',
		medico: {
			id: 'med-001',
			matricula: 'MN-98765',
			nombre: 'Dr. Bob',
			usuario: { id: 'usr-med-1', nombreUsuario: 'dr_bob', password: '***' },
			especialidad: [{ id: 'esp-1', nombre: 'Traumatología', duracionTurnoEnMins: 30, costoConsutla: 8000 }],
			practicas: [{
				id: 'prac-1',
				codigo: 'TRM-01',
				nombre: 'Consulta Traumatológica General',
				duracionTurnoEnMins: 30,
				costo: 10000
			}],
			sedes: [{ id: 'sede-1', nombre: 'Clínica Fondo de Bikini', direccion: 'Calle Concha 123' }],
			disponibilidadHoraria: ['LUNES', 'MIERCOLES', 'VIERNES']
		},
		paciente: null as any,
		sede: { id: 'sede-1', nombre: 'Clínica Fondo de Bikini', direccion: 'Calle Concha 123' },
		practica: {
			id: 'prac-1',
			codigo: 'TRM-01',
			nombre: 'Consulta Traumatológica General',
			duracionTurnoEnMins: 30,
			costo: 10000
		},
		especialidad: null as any,
		historialEstados: [
			{
				fechaHoraIngreso: '2026-10-01T08:00:00Z',
				estado: 'disponible',
				usuario: { id: 'usr-admin', nombreUsuario: 'admin_agenda', password: '***' },
				motivo: 'Generación de agenda mensual',
				turno: null as any
			}
		],
		propuestasFecha: []
	},
	{
		id: 'turno03',
		fechaHora: '2026-10-27T14:00:00Z', // 2:00 PM (Otro día, otro médico)
		estado: 'disponible',
		costoBase: 15000,
		costo: 15000,
		nivelCobertura: 'no_cubierta',
		medico: {
			id: 'med-002',
			matricula: 'MN-54321',
			nombre: 'Dra. Ana Martínez',
			usuario: { id: 'usr-med-2', nombreUsuario: 'dra_martinez', password: '***' },
			especialidad: [{ id: 'esp-2', nombre: 'Cardiología', duracionTurnoEnMins: 45, costoConsutla: 12000 }],
			practicas: [{
				id: 'prac-2',
				codigo: 'CAR-01',
				nombre: 'Consulta Cardiológica',
				duracionTurnoEnMins: 45,
				costo: 15000
			}],
			sedes: [{ id: 'sede-2', nombre: 'Centro Médico Central', direccion: 'Av. Corrientes 456' }],
			disponibilidadHoraria: ['MARTES', 'JUEVES']
		},
		paciente: null as any,
		sede: { id: 'sede-2', nombre: 'Centro Médico Central', direccion: 'Av. Corrientes 456' },
		practica: { id: 'prac-2', codigo: 'CAR-01', nombre: 'Consulta Cardiológica', duracionTurnoEnMins: 45, costo: 15000 },
		especialidad: null as any,
		historialEstados: [
			{
				fechaHoraIngreso: '2026-10-01T08:00:00Z',
				estado: 'disponible',
				usuario: { id: 'usr-admin', nombreUsuario: 'admin_agenda', password: '***' },
				motivo: 'Generación de agenda mensual',
				turno: null as any
			}
		],
		propuestasFecha: []
	}
];
