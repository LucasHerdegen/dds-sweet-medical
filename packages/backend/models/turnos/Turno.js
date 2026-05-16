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

	constructor({ medico, fechaHora, sede })
	{
		this.medico = medico;
		this.fechaHora = fechaHora;
		this.sede = sede;

		this.estado = EstadoTurno.DISPONIBLE;
		this.historialEstados = [
			new CambioEstadoTurno({ fechaHoraIngreso: new Date(), estado: EstadoTurno.DISPONIBLE, turno: this })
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
			{ fechaHoraIngreso: new Date(), estado: nuevoEstado, turno: this, usuario: quien, motivo }
		);

		this.historialEstados.push(cambioDeEstado);
	}

	proponerFechaModificacion(propuestaFecha)
	{
		console.log(propuestaFecha);
		if (
			this.propuestasFecha?.some(p =>
				p.propuestoPor._id.toString() !== propuestaFecha.propuestoPor._id.toString() && p.pendiente
			)
		)
		{
			throw new Error('Hay propuestas de modificación hechas por el otro usuario que aún no han sido resueltas');
		}
		this.actualizarEstado(EstadoTurno.PENDIENTE, propuestaFecha.propuestoPor, 'Solicitud de cambio de fecha');
		this.propuestasFecha.push(propuestaFecha);
	}

	eliminarPropuestaModificacion(id)
	{
		const user = this.propuestasFecha.find(p => p.id == id).propuestoPor;
		this.propuestasFecha = this.propuestasFecha.filter(p => p.id != id);
		if (this.propuestasFecha.length == 0)
			this.actualizarEstado(EstadoTurno.CONFIRMADO, user, 'Eliminacion de solicitudes de cambio de fecha');
	}

	aceptarFechaModificacion(id)
	{
		const propuesta = this.propuestasFecha.find(p => p.id == id);
		propuesta.cerrar(true);
		this.fechaHora = propuesta.fechaPropuesta;
		this.actualizarEstado(EstadoTurno.CONFIRMADO, propuesta.confirmador, 'Solicitud de cambio de fecha aceptado');
		this.propuestasFecha.filter(p => p.pendiente).forEach(p => p.cerrar(false));
	}

	rechazarFechaModificacion(id)
	{
		this.propuestasFecha.find(p => p.id == id).cerrar(false);
	}

	verificarCondicionParaCancelar(ahora)
	{
		const unaHoraEnMs = 60 * 60 * 1000;

		const diferencia = this.fechaHora.getTime() - ahora.getTime();

		return diferencia < unaHoraEnMs;
	}
}
