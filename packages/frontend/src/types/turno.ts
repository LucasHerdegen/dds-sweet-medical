export interface Sede
{
	id: string;
	nombre: string;
	direccion: string;
}
export interface Especialidad
{
	id: string;
	nombre: string;
	duracionEnMins: number;
	costo: number;
}
export interface Practica
{
	id: string;
	codigo: string;
	nombre: string;
	duracionEnMins: number;
	costo: number;
}
export interface Medico
{
	id: string;
	nombre: string;
	matricula: string;
	especialidades: Especialidad[];
	practicas: Practica[];
}
export interface Turno
{
	id: string;
	medico: Medico;
	fechaHora: string;
	sede: Sede;
	practica?: Practica;
	especialidad?: Especialidad;
	estado: 'disponible' | 'reservado' | 'confirmado' | 'cancelado' | 'realizado';
	costo: number;
}
export interface BusquedaTurnosResponse
{
	turnos: Turno[];
	numeroDePagina: number;
	cantidadPorPagina: number;
	totalPaginas: number;
	totalTurnos: number;
}
