import { Especialidad } from '../Especialidad.js';
import { CambioEstadoTurno } from './CambioEstadoTurno.js';
import { CambioFechaTurno } from './CambioFechaTurno.js';
import { EstadoTurno } from './EstadoTurno.js';
import { Medico } from './Medico.js';
import { Paciente } from './Paciente.js';
import { Practica } from './Practica.js';

export class Turno
{
	/** @type {string} */ id;
	/** @type {Medico} */ medico;
	/** @type {Paciente} */ paciente;
	/** @type {Date} */ fechaHora;
	/** @type {Sede} */ sede;
	/** @type {Practica} */ practica;
	/** @type {EstadoTurno} */ estado;
	/** @type {CambioEstadoTurno[]} */ historialEstados;
	/** @type {Especialidad} */ especialidad;
	/** @type {number} */ costo;
	/** @type {CambioFechaTurno[]} */ cambiosFecha;
	// un turno puede ser por una practica o una especialidad (excluyente) : Realizado

	constructor({ medico, paciente, fechaHora, sede, servicio })
	{
		if (!(medico instanceof Medico) || !(paciente instanceof Paciente) || !(fechaHora instanceof Date))
			throw new Error('Parámetros faltantes a la hora de construir Turno');

		if (servicio instanceof Practica)
		{
			this.practica = servicio;
		}
		if (servicio instanceof Especialidad)
		{
			this.especialidad = servicio;
		} else
		{
			throw new Error('No se asigno ni una practica ni una especialidad al turno');
		}

		this.costo = servicio.costo;
		this.medico = medico;
		this.paciente = paciente;
		this.fechaHora = fechaHora;
		this.sede = sede;

		this.estado = EstadoTurno.DISPONIBLE;
		this.historialEstados = [
			new CambioEstadoTurno({ fechaHoraIngreso: new Date(), estado: EstadoTurno.DISPONIBLE, turno: this })
		];

		this.cambiosFecha = [];
	}
	// puede guardar ya un estado inicial cuando se crea y setear de default el estado como disponible : Realizado
	// Crear una notificación a la hora de actualizar el estado
	/**
	 * @param {EstadoTurno} nuevoEstado
	 * @param {Usuario} quien
	 * @param {string} motivo
	 */
	actualizarEstado(nuevoEstado, quien, motivo)
	{
		this.estado = nuevoEstado;

		const cambioDeEstado = new CambioEstadoTurno({
			fechaHoraIngreso: new Date(),
			estado: nuevoEstado,
			turno: this,
			usuario: quien,
			motivo: motivo
		});

		this.historialEstados.push(cambioDeEstado);
	}

	proponerFechaModificacion(cambioFecha)
	{
		if (this.cambiosFecha.some(c => c.propuestoPor != cambioFecha.propuestoPor && c.pendiente))
		{
			throw new Error('Hay propuestas de modificación hechas por el otro usuario que aún no han sido resueltas');
		}
		this.actualizarEstado(EstadoTurno.PENDIENTE, cambioFecha.propuestoPor, 'Solicitud de cambio de fecha');
		this.cambiosFecha.push(cambioFecha);
	}

	aceptarFechaModificacion(cambioFecha)
	{
		this.cambiosFecha.find(c => cambioFecha == c).cerrar(true);
		this.fechaHora = cambioFecha.fechaPropuesta;
		this.actualizarEstado(EstadoTurno.CONFIRMADO, cambioFecha.confirmador, 'Solicitud de cambio de fecha aceptado');
		this.cambiosFecha.filter(c => c.pendiente).forEach(c => c.cerrar(false));
	}

	rechazarFechaModificacion(cambioFecha)
	{
		this.cambiosFecha.find(c => cambioFecha == c).cerrar(false);
	}

	setCosto(nuevoCosto)
	{
		this.costo = nuevoCosto;
	}

	setPaciente(nuevoPaciente)
	{
		this.paciente = nuevoPaciente;
	}

	verificarCondicionParaCancelar(ahora)
	{
		const unaHoraEnMs = 60 * 60 * 1000;

		const diferencia = this.fechaHora.getTime() - ahora.getTime();

		if (diferencia < unaHoraEnMs)
		{
			throw new Error('para cancelar un turno tiene que haber una hora de anticipacion con la hora asignada');
		}
	}
}
