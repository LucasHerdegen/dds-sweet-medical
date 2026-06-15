import { Medico } from '@/utils/types/Medico';

export const mockMedicoData: Medico = {
	id: 'mock-id-123',
	usuario: 'simulacion123',
	matricula: 'MN-12345',
	nombre: 'Dr. Nefario Kasten Oscar Bruno',
	especialidades: [
		{ id: 'esp-1', nombre: 'Diagnóstico Médico', duracionEnMins: 60, costoConsulta: 15000 },
		{ id: 'esp-2', nombre: 'Nefrología', duracionEnMins: 45, costoConsulta: 12000 }
	],
	practicas: [
		{ id: 'prac-1', codigo: '42.01.01', nombre: 'Resonancia Magnética', duracionEnMins: 45, costoConsulta: 25000 },
		{ id: 'prac-2', codigo: '10.01.02', nombre: 'Electrocardiograma', duracionEnMins: 15, costoConsulta: 5000 }
	]
};
