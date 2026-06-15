export interface Especialidad
{
	id: string;
	nombre: string;
	duracionEnMins: number;
	costoConsulta: number;
}

export interface Practica
{
	id: string;
	codigo: string;
	nombre: string;
	duracionEnMins: number;
	costoConsulta: number;
}

export interface Medico
{
	id: string;
	usuario: string;
	matricula: string;
	nombre: string;
	especialidades: Especialidad[];
	practicas: Practica[];
}
