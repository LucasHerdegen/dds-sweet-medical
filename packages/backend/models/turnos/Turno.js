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
	/** @type {number} */ costoBase;
	/** @type {PropuestaFechaTurno[]} */ propuestasFecha;
	/** @type {NivelCobertura} */ nivelCobertura;
	/** @type {string} */ disponibilidadHoraria;

	constructor({ medico, fechaHora, sede, servicio, disponibilidadHoraria })
	{
		this.medico = medico;
		this.disponibilidadHoraria = disponibilidadHoraria;
		this.fechaHora = fechaHora;
		this.sede = sede;

		this.estado = EstadoTurno.DISPONIBLE;
		this.historialEstados = [
			new CambioEstadoTurno({
				fechaHoraIngreso: new Date(),
				estado: EstadoTurno.DISPONIBLE,
				usuario: medico.usuario,
				turno: this
			})
		];

		if (servicio instanceof Especialidad)
		{
			this.especialidad = servicio;
			this.costoBase = servicio.costoConsulta;
			this.costo = servicio.costoConsulta;
		}
		if (servicio instanceof Practica)
		{
			this.practica = servicio;
			this.costoBase = servicio.costoConsulta;
			this.costo = servicio.costoConsulta;
		}

		this.propuestasFecha = [];
	}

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
			motivo
		});

		this.historialEstados.push(cambioDeEstado);
	}

	proponerFechaModificacion(propuestaFecha)
	{
		if (
			this.propuestasFecha?.some(p =>
				p.propuestoPor.id.toString() !== propuestaFecha.propuestoPor.id.toString() && p.pendiente
			)
		)
		{
			return false;
		}
		if (this.estado !== EstadoTurno.PENDIENTE)
			this.actualizarEstado(EstadoTurno.PENDIENTE, propuestaFecha.propuestoPor, 'Solicitud de cambio de fecha');

		this.propuestasFecha.push(propuestaFecha);
		return true;
	}

	eliminarPropuestaModificacion(id)
	{
		const propuesta = this.propuestasFecha.find(p => p.id == id);
		if (!propuesta)
			return false;

		this.propuestasFecha = this.propuestasFecha.filter(p => p != propuesta);
		if (this.propuestasFecha.length == 0)
		{
			this.actualizarEstado(
				EstadoTurno.CONFIRMADO,
				propuesta.propuestoPor,
				'Eliminacion de solicitudes de cambio de fecha'
			);
		}

		return propuesta;
	}

	modificarPropuestaModificacion(id, aceptado)
	{
		const propuesta = this.propuestasFecha.find(p => p.id == id);
		if (!propuesta)
			return false;

		if (aceptado)
		{
			propuesta.cerrar(true);
			this.fechaHora = propuesta.fechaPropuesta;
			this.actualizarEstado(EstadoTurno.CONFIRMADO, propuesta.confirmador, 'Solicitud de cambio de fecha aceptado');
			this.propuestasFecha.filter(p => p.pendiente).forEach(p => p.cerrar(false));
		} else
		{
			propuesta.cerrar(false);
		}

		return propuesta;
	}

	verificarCondicionParaCancelar(ahora)
	{
		const unaHoraEnMs = 60 * 60 * 1000;

		const diferencia = this.fechaHora.getTime() - ahora.getTime();

		return diferencia < unaHoraEnMs;
	}

	obtenerDuracion()
	{
		if (this.especialidad) return this.especialidad.duracionEnMins;
		if (this.practica) return this.practica.duracionEnMins;
		return 0;
	}

	seSuperponeCon(otroTurno)
	{
		const desdeA = this.fechaHora.getTime();
		const hastaA = desdeA + this.obtenerDuracion() * 60000;

		const desdeB = otroTurno.fechaHora.getTime();
		const hastaB = desdeB + otroTurno.obtenerDuracion() * 60000;

		return desdeA < hastaB && hastaA > desdeB;
	}
}
