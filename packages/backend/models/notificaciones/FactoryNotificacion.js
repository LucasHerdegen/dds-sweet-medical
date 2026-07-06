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
		const idDestinatario = destinatario.usuario ? destinatario.usuario.id : destinatario.id;

		const esParaPaciente = turno.paciente && (turno.paciente.usuario?.id?.toString() === idDestinatario?.toString() || turno.paciente.usuario?._id?.toString() === idDestinatario?.toString());
		const generador = esParaPaciente
			? this.mensajesPaciente
			: this.mensajesMedico;

		const mensaje = generador[turno.estado]?.(turno) || `Turno: ${turno.estado}`;

		return new Notificacion({
			id: turno.id,
			destinatario: destinatario.usuario ? destinatario.usuario : destinatario,
			remitente: remitente.usuario ? remitente.usuario : remitente,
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
				medico: turno.medico.usuario ? turno.medico.usuario.nombreUsuario : turno.medico.nombre,
				id: turno.id
			}),
		confirmado: turno =>
			this.traductor.traducir('paciente.confirmado', {
				fechaHora: turno.fechaHora.toLocaleString(),
				sede: turno.sede.nombre,
				medico: turno.medico.usuario ? turno.medico.usuario.nombreUsuario : turno.medico.nombre,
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
				paciente: turno.paciente.usuario ? turno.paciente.usuario.nombreUsuario : turno.paciente.nombre,
				id: turno.id
			}),
		confirmado: turno =>
			this.traductor.traducir('medico.confirmado', {
				fechaHora: turno.fechaHora.toLocaleString(),
				sede: turno.sede.nombre,
				paciente: turno.paciente.usuario ? turno.paciente.usuario.nombreUsuario : turno.paciente.nombre,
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
