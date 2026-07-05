export interface Turno
{
	id: string;
	medico: Medico;
	paciente?: Paciente;
	fechaHora: string;
	sede: Sede;
	practica: Practica;
	especialidad: Especialidad;
	estado: Estado;
	historialEstados: CambioEstadoTurno[];
	costo: number;
	nivelCobertura: NivelCobertura;
	propuestasFecha: PropuestaFecha[];
	costoBase: number;
}

export interface Medico
{
	id: string;
	usuario: Usuario;
	matricula: string;
	nombre: string;
	especialidad: Especialidad[];
	practicas: Practica[];
	sedes: Sede[];
	disponibilidadHoraria: DisponibilidadHoraria[];
}

interface Paciente
{
	id: string;
	usuario: Usuario;
	dni: string;
	nombre: string;
	obraSocial: ObraSocial;
}

interface Sede
{
	id: string;
	nombre: string;
	direccion: string;
}

interface Practica
{
	id: string;
	codigo: string;
	nombre: string;
	duracionTurnoEnMins: number;
	costo: number;
}

export type NivelCobertura = 'total' | 'parcial' | 'no_cubierta';

export type Estado = 'disponible' | 'reservado' | 'confirmado' | 'cancelado' | 'realizado' | 'pendiente';

export type DisponibilidadHoraria = 'LUNES' | 'MARTES' | 'MIERCOLES' | 'JUEVES' | 'VIERNES' | 'SABADO' | 'DOMINGO';

interface Usuario
{
	id: string;
	nombreUsuario: string;
	password: string;
}

interface Especialidad
{
	id: string;
	nombre: string;
	duracionTurnoEnMins: number;
	costoConsutla: number;
}

interface ObraSocial
{
	id: string;
	nombre: string;
}

interface PropuestaFecha
{
	id: string;
	pendiente: boolean;
	aceptado: boolean;
	propuestoPor: Usuario;
	confirmador: Usuario;
	fechaPropuesta: string;
}

export interface CambioEstadoTurno
{
	fechaHoraIngreso: string;
	estado: Estado;
	turno: Turno;
	usuario: Usuario;
	motivo: string;
}

export interface BusquedaTurnosResponse
{
	turnos: Turno[];
	numeroDePagina: number;
	cantidadPorPagina: number;
	totalPaginas: number;
	totalTurnos: number;
}

export interface ReservaTurno
{
	reservado: boolean;
	servicio: string;
	mensaje?: string;
}

export interface ReservarTurnoResponse
{
	success: boolean;
	data: Turno | null;
}

export interface getTurnoResponse
{
	success: boolean;
	data: Turno;
}

export interface getTurnosResponse
{
	success: boolean;
	data: Turno[];
}
