import { Especialidad } from '../prestaciones/Especialidad.js';
import { Practica } from '../prestaciones/Practica.js';
import { Medico } from '../usuarios/Medico.js';
import { Paciente } from '../usuarios/Paciente.js';
import { CambioEstadoTurno } from './CambioEstadoTurno.js';
import { EstadoTurno } from './EstadoTurno.js';
import { PropuestaFechaTurno } from './PropuestaFechaTurno.js';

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
	/** @type {PropuestaFechaTurno[]} */ propuestasFecha;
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
			new CambioEstadoTurno(new Date(), EstadoTurno.DISPONIBLE, this)
		];

		this.propuestasFecha = [];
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

		const cambioDeEstado = new CambioEstadoTurno(
			new Date(),
			nuevoEstado,
			this,
			quien,
			motivo
		);

		this.historialEstados.push(cambioDeEstado);
	}

	proponerFechaModificacion(propuestaFecha)
	{
		if (this.propuestasFecha.some(p => p.propuestoPor != propuestaFecha.propuestoPor && p.pendiente))
		{
			throw new Error('Hay propuestas de modificación hechas por el otro usuario que aún no han sido resueltas');
		}
		this.actualizarEstado(EstadoTurno.PENDIENTE, propuestaFecha.propuestoPor, 'Solicitud de cambio de fecha');
		this.propuestasFecha.push(propuestaFecha);
	}

	eliminarPropuestaModificacion(index)
	{
		const user = this.propuestasFecha[index].propuestoPor;
		this.propuestasFecha.splice(index, 1);
		if (this.propuestasFecha.length == 0)
			this.actualizarEstado(EstadoTurno.CONFIRMADO, user, 'Eliminacion de solicitudes de cambio de fecha');
	}

	aceptarFechaModificacion(index)
	{
		const propuesta = this.propuestasFecha[index];
		propuesta.cerrar(true);
		this.fechaHora = propuesta.fechaPropuesta;
		this.actualizarEstado(EstadoTurno.CONFIRMADO, propuesta.confirmador, 'Solicitud de cambio de fecha aceptado');
		this.propuestasFecha.filter(p => p.pendiente).forEach(p => p.cerrar(false));
	}

	rechazarFechaModificacion(index)
	{
		this.propuestasFecha[index].cerrar(false);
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
