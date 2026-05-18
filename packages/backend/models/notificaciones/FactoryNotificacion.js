/**
 * @author TGI
 */
import { Paciente } from '../usuarios/Paciente.js';
import { Notificacion } from './Notificacion.js';
import { TraductorFacade } from './TraductorFacade.js';

export class FactoryNotificacion
{
	/**
	 * @param {Turno} turno
	 * @param {Usuario} destinatario
	 * @param {Usuario} remitente
	 * @param {import('./TraductorFacade.js').TraductorFacade}
	 */

	constructor(traductor)
	{
		this.traductor = traductor;
	}

	crearSegunEstadoTurno(turno, destinatario, remitente)
	{
		const esParaPaciente = destinatario instanceof Paciente;
		const generador = esParaPaciente
			? this.mensajesPaciente
			: this.mensajesMedico;

		const mensaje = generador[turno.estado]?.(turno) || `Turno: ${turno.estado}`;

		return new Notificacion({
			id: turno.id,
			destinatario: destinatario,
			remitente: remitente,
			mensaje: mensaje,
			fechaHoraCreacion: new Date(),
			fechaHoraLeida: null,
			leida: false
		});
	}

	mensajesPaciente = {
		reservado: turno =>
			this.traductor.traducir('paciente.reservado', {
				fechaHora: turno.fechaHora.toLocaleString(),
				sede: turno.sede.nombre,
				medico: turno.medico.nombreUsuario,
				id: turno.id
			}),
		confirmado: turno =>
			this.traductor.traducir('paciente.confirmado', {
				fechaHora: turno.fechaHora.toLocaleString(),
				sede: turno.sede.nombre,
				medico: turno.medico.nombreUsuario,
				id: turno.id
			}),
		cancelado: turno =>
			this.traductor.traducir('paciente.cancelado', {
				fechaHora: turno.fechaHora.toLocaleString(),
				id: turno.id
			}),
		realizado: turno =>
			this.traductor.traducir('paciente.realizado', {
				fechaHora: turno.fechaHora.toLocaleString(),
				id: turno.id
			}),
		pendiente: turno =>
			this.traductor.traducir('paciente.pendiente', {
				fechaHora: turno.fechaHora.toLocaleString(),
				id: turno.id
			})
	};

	mensajesMedico = {
		reservado: turno =>
			this.traductor.traducir('medico.reservado', {
				fechaHora: turno.fechaHora.toLocaleString(),
				sede: turno.sede.nombre,
				paciente: turno.paciente.nombreUsuario,
				id: turno.id
			}),
		confirmado: turno =>
			this.traductor.traducir('medico.confirmado', {
				fechaHora: turno.fechaHora.toLocaleString(),
				sede: turno.sede.nombre,
				paciente: turno.paciente.nombreUsuario,
				id: turno.id
			}),
		cancelado: turno =>
			this.traductor.traducir('medico.cancelado', {
				fechaHora: turno.fechaHora.toLocaleString(),
				id: turno.id
			}),
		realizado: turno =>
			this.traductor.traducir('medico.realizado', {
				fechaHora: turno.fechaHora.toLocaleString(),
				id: turno.id
			}),
		pendiente: turno =>
			this.traductor.traducir('medico.pendiente', {
				fechaHora: turno.fechaHora.toLocaleString(),
				id: turno.id
			})
	};
}
