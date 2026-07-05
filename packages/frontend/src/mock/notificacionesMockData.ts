import { Notificacion } from '@/utils/types/notificacion';

const DESTINATARIO_PACIENTE = {
	id: '66461a2b8f1a2c3d4e5f6011',
	nombreUsuario: 'paciente1'
};

export const mockNotificacion: Notificacion[] = [
	{
		id: '6a0b434057e4ab6e552a011a',
		remitente: { id: '66461a2b8f1a2c3d4e5f6010', nombreUsuario: 'Dr. Kenso Tenma' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'El médico canceló su turno de cardiología por urgencia hospitalaria.',
		leida: true,
		fechaHoraCreacion: '2026-06-07T09:00:00.000Z',
		fechaHoraLeida: '2026-06-07T11:15:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a011b',
		remitente: { id: '66461a2b8f1a2c3d4e5f6020', nombreUsuario: 'Dra. Nina Fortner' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Nueva propuesta de turno recibida para Neurología: Jueves 11/06 a las 14:00hs.',
		leida: false,
		fechaHoraCreacion: '2026-06-07T08:30:00.000Z',
		fechaHoraLeida: null
	},
	{
		id: '6a0b434057e4ab6e552a011c',
		remitente: { id: '66461a2b8f1a2c3d4e5f6021', nombreUsuario: 'Sistema de Autogestión' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Su turno para Laboratorio Clínico ha sido confirmado con éxito.',
		leida: false,
		fechaHoraCreacion: '2026-06-06T18:00:00.000Z',
		fechaHoraLeida: null
	},
	{
		id: '6a0b434057e4ab6e552a011d',
		remitente: { id: '66461a2b8f1a2c3d4e5f6022', nombreUsuario: 'Dr. Dieter Griessen' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Los resultados de sus estudios de Pediatría ya están disponibles en el portal.',
		leida: true,
		fechaHoraCreacion: '2026-06-06T15:20:00.000Z',
		fechaHoraLeida: '2026-06-06T19:15:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a011e',
		remitente: { id: '66461a2b8f1a2c3d4e5f6023', nombreUsuario: 'Administración Central' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Recordatorio: Debe presentar credencial física y orden médica para su próximo turno.',
		leida: false,
		fechaHoraCreacion: '2026-06-05T10:00:00.000Z',
		fechaHoraLeida: null
	},
	{
		id: '6a0b434057e4ab6e552a011f',
		remitente: { id: '66461a2b8f1a2c3d4e5f6010', nombreUsuario: 'Dr. Kenso Tenma' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Se ha modificado el horario de su consulta presencial a las 10:30hs.',
		leida: true,
		fechaHoraCreacion: '2026-06-04T12:00:00.000Z',
		fechaHoraLeida: '2026-06-04T14:22:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a0120',
		remitente: { id: '66461a2b8f1a2c3d4e5f6024', nombreUsuario: 'Dr. Gregory House' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'El especialista rechazó su solicitud de sobreturno. Motivo: No es Lupus.',
		leida: false,
		fechaHoraCreacion: '2026-06-03T16:45:00.000Z',
		fechaHoraLeida: null
	},
	{
		id: '6a0b434057e4ab6e552a0121',
		remitente: { id: '66461a2b8f1a2c3d4e5f6021', nombreUsuario: 'Sistema de Autogestión' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Su contraseña de portal de salud ha sido actualizada correctamente.',
		leida: true,
		fechaHoraCreacion: '2026-06-02T11:00:00.000Z',
		fechaHoraLeida: '2026-06-02T11:02:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a0122',
		remitente: { id: '66461a2b8f1a2c3d4e5f6020', nombreUsuario: 'Dra. Nina Fortner' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Se liberó una vacante para su consulta de Neurología para este viernes.',
		leida: false,
		fechaHoraCreacion: '2026-06-01T09:15:00.000Z',
		fechaHoraLeida: null
	},
	{
		id: '6a0b434057e4ab6e552a0123',
		remitente: { id: '66461a2b8f1a2c3d4e5f6023', nombreUsuario: 'Administración Central' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Su prestador médico (Swiss Medical) requiere validación de token digital.',
		leida: false,
		fechaHoraCreacion: '2026-05-31T14:00:00.000Z',
		fechaHoraLeida: null
	},
	{
		id: '6a0b434057e4ab6e552a0124',
		remitente: { id: '66461a2b8f1a2c3d4e5f6010', nombreUsuario: 'Dr. Kenso Tenma' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Receta digital emitida para: Enalapril 10mg. Disponible en farmacias adheridas.',
		leida: true,
		fechaHoraCreacion: '2026-05-30T18:30:00.000Z',
		fechaHoraLeida: '2026-05-30T20:00:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a0125',
		remitente: { id: '66461a2b8f1a2c3d4e5f6025', nombreUsuario: 'Dr. Julius Reichwein' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Su sesión de Psicología Clínica ha sido programada para el lunes 08/06.',
		leida: true,
		fechaHoraCreacion: '2026-05-29T10:00:00.000Z',
		fechaHoraLeida: '2026-05-29T11:45:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a0126',
		remitente: { id: '66461a2b8f1a2c3d4e5f6021', nombreUsuario: 'Sistema de Autogestión' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Alerta: Intento de inicio de sesión detectado desde una nueva IP (San Miguel).',
		leida: true,
		fechaHoraCreacion: '2026-05-28T23:12:00.000Z',
		fechaHoraLeida: '2026-05-28T23:15:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a0127',
		remitente: { id: '66461a2b8f1a2c3d4e5f6022', nombreUsuario: 'Dr. Dieter Griessen' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Por favor, recuerde traer el carnet de vacunación completo a la consulta.',
		leida: false,
		fechaHoraCreacion: '2026-05-27T15:00:00.000Z',
		fechaHoraLeida: null
	},
	{
		id: '6a0b434057e4ab6e552a0128',
		remitente: { id: '66461a2b8f1a2c3d4e5f6023', nombreUsuario: 'Administración Central' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Su orden de ecografía abdominal ha sido auditada y aprobada.',
		leida: true,
		fechaHoraCreacion: '2026-05-26T12:20:00.000Z',
		fechaHoraLeida: '2026-05-26T15:40:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a0129',
		remitente: { id: '66461a2b8f1a2c3d4e5f6024', nombreUsuario: 'Dr. Gregory House' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Se solicita repetición de análisis de sangre por muestra coagulada.',
		leida: false,
		fechaHoraCreacion: '2026-05-25T08:00:00.000Z',
		fechaHoraLeida: null
	},
	{
		id: '6a0b434057e4ab6e552a0130',
		remitente: { id: '66461a2b8f1a2c3d4e5f6010', nombreUsuario: 'Dr. Kenso Tenma' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Turno de control posquirúrgico agendado para el 15/06 a las 09:00hs.',
		leida: true,
		fechaHoraCreacion: '2026-05-24T17:10:00.000Z',
		fechaHoraLeida: '2026-05-24T19:02:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a0131',
		remitente: { id: '66461a2b8f1a2c3d4e5f6021', nombreUsuario: 'Sistema de Autogestión' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Encuesta de satisfacción: Califique la atención recibida en su último turno.',
		leida: true,
		fechaHoraCreacion: '2026-05-23T11:45:00.000Z',
		fechaHoraLeida: '2026-05-23T22:15:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a0132',
		remitente: { id: '66461a2b8f1a2c3d4e5f6020', nombreUsuario: 'Dra. Nina Fortner' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Turno cancelado por el paciente: Neurología (Fecha original: 29/05).',
		leida: true,
		fechaHoraCreacion: '2026-05-22T14:30:00.000Z',
		fechaHoraLeida: '2026-05-22T14:31:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a0133',
		remitente: { id: '66461a2b8f1a2c3d4e5f6023', nombreUsuario: 'Administración Central' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: "La sede 'Palermo' permanecerá cerrada el 25 de Mayo por feriado nacional.",
		leida: true,
		fechaHoraCreacion: '2026-05-20T09:00:00.000Z',
		fechaHoraLeida: '2026-05-21T08:12:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a0134',
		remitente: { id: '66461a2b8f1a2c3d4e5f6010', nombreUsuario: 'Dr. Kenso Tenma' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'El medico canceló su turno de cardiologia.',
		leida: true,
		fechaHoraCreacion: '2026-05-18T08:00:00.000Z',
		fechaHoraLeida: '2026-06-06T19:15:59.682Z'
	},
	{
		id: '6a0b434057e4ab6e552a0135',
		remitente: { id: '66461a2b8f1a2c3d4e5f6025', nombreUsuario: 'Dr. Julius Reichwein' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Nueva propuesta de turno recibida para Psicología: Martes 26/05 a las 16:00hs.',
		leida: true,
		fechaHoraCreacion: '2026-05-17T16:00:00.000Z',
		fechaHoraLeida: '2026-05-17T19:40:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a0136',
		remitente: { id: '66461a2b8f1a2c3d4e5f6022', nombreUsuario: 'Dr. Dieter Griessen' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Estudios de rutina aprobados. Se solicita agendar control presencial.',
		leida: true,
		fechaHoraCreacion: '2026-05-16T11:20:00.000Z',
		fechaHoraLeida: '2026-05-16T13:00:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a0137',
		remitente: { id: '66461a2b8f1a2c3d4e5f6021', nombreUsuario: 'Sistema de Autogestión' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Bienvenido al nuevo panel de notificaciones de la clínica.',
		leida: true,
		fechaHoraCreacion: '2026-05-15T08:00:00.000Z',
		fechaHoraLeida: '2026-05-15T08:30:00.000Z'
	},
	{
		id: '6a0b434057e4ab6e552a0138',
		remitente: { id: '66461a2b8f1a2c3d4e5f6023', nombreUsuario: 'Administración Central' },
		destinatario: DESTINATARIO_PACIENTE,
		mensaje: 'Alta de usuario exitosa en el sistema de gestión hospitalaria.',
		leida: true,
		fechaHoraCreacion: '2026-05-15T07:45:00.000Z',
		fechaHoraLeida: '2026-05-15T08:00:00.000Z'
	}
];
