/**
 * @author TGI
 */
import { Notificacion } from './Notificacion.js';
import { Paciente } from '../usuarios/Paciente.js';

export class FactoryNotificacion
{
	/**
	 * @param {Turno} turno
	 * @param {Usuario} destinatario
	 * @param {Usuario} remitente
	 */
	// poder cambiar el mensaje segun el estado --> listo
	// que pasaria si despues quiero cambiar el idioma de la notificacion?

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
			`Tu turno ha sido reservado para ${turno.fechaHora.toLocaleString()}, en la sede ${turno.sede.nombre} con el medico ${turno.medico.nombreUsuario}, id del turno: ${turno.id}`,
		confirmado: turno =>
			`Tu turno está confirmado para ${turno.fechaHora.toLocaleString()}, en la sede ${turno.sede.nombre} con el medico ${turno.medico.nombreUsuario}, id del turno: ${turno.id}`,
		cancelado: turno =>
			`Tu turno para la fecha ${turno.fechaHora.toLocaleString()} ha sido cancelado, id del turno: ${turno.id}`,
		realizado: turno =>
			`Tu consulta para la fecha ${turno.fechaHora.toLocaleString()} ha sido completada, id del turno: ${turno.id}`,
		pendiente: turno =>
			`Tu consulta para la fecha ${turno.fechaHora.toLocaleString()} está pendiente, id del turno: ${turno.id}`
	};

	mensajesMedico = {
		reservado: turno =>
			`Nuevo turno con ${turno.paciente.nombreUsuario}, en la sede ${turno.sede.nombre} para la fecha ${turno.fechaHora.toLocaleString()}, id del turno: ${turno.id}`,
		confirmado: turno =>
			`Turno confirmado con ${turno.paciente.nombreUsuario}, en la sede ${turno.sede.nombre} para la fecha ${turno.fechaHora.toLocaleString()}, id del turno: ${turno.id}`,
		cancelado: turno =>
			`Turno para la fecha ${turno.fechaHora.toLocaleString()} ha sido cancelado, id del turno: ${turno.id}`,
		realizado: turno =>
			`Consulta de la fecha ${turno.fechaHora.toLocaleString()} ha sido realizada, id del turno: ${turno.id}`,
		pendiente: turno =>
			`Consulta de la fecha ${turno.fechaHora.toLocaleString()} está pendiente, id del turno: ${turno.id}`
	};
}
