import React from 'react';
import { Notificacion } from '../../utils/types/notificacion';

interface TarjetaNotificacionProps
{
	notificacion: Notificacion;
	onClick: () => void;
}

export const TarjetaNotificacion: React.FC<TarjetaNotificacionProps> = ({ notificacion, onClick }) =>
{
	const estiloFila = notificacion.leida ? 'bg-white text-gray-600' : 'bg-blue-50 font-bold text-gray-900';

	const fechaFormateada = notificacion.fechaHoraCreacion
		? new Date(notificacion.fechaHoraCreacion).toLocaleDateString('es-AR', {
			day: '2-digit',
			month: '2-digit',
			year: '2-digit',
			hour: '2-digit',
			minute: '2-digit'
		})
		: '';

	return (
		<div
			onClick={onClick}
			className={`flex items-center justify-between p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors ${estiloFila}`}
		>
			<div className='flex items-center space-x-4 overflow-hidden mr-4'>
				{!notificacion.leida && <div className='w-2 h-2 rounded-full bg-swiss shrink-0 animate-pulse' />}
				<span className='w-52 truncate'>{notificacion.remitente.nombreUsuario}</span>
				<p className='truncate text-sm'>{notificacion.mensaje}</p>
			</div>
			<div className='text-xs text-gray-400 shrink-0'>{fechaFormateada}</div>
		</div>
	);
};
