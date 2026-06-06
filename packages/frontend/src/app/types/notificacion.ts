export interface Usuario
{
	id: string;
	nombreUsuario: string;
}

export interface Notificacion
{
	id: string;
	destinatario: Usuario;
	remitente: Usuario;
	fechaHoraCreacion: string | null;
	fechaHoraLeida: string | null;
	mensaje: string;
	leida: boolean;
}

export interface NotificacionResponse
{
	success: boolean;
	data: Notificacion[];
	paginacion: {
		totalItems: number;
		totalPaginas: number;
		paginaActual: number;
		limitePorPagina: number;
		totalNoLeidas: number;
	};
}

export interface MarkAsReadResponse
{
	success: boolean;
	data: Notificacion;
}
