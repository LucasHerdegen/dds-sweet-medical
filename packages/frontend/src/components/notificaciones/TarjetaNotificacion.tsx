import { Notificacion } from '../../utils/types/notificacion';

interface TarjetaNotificacionProps
{
	notificacion: Notificacion;
	onClick: () => void;
}

export default function TarjetaNotificacion({ notificacion, onClick }: TarjetaNotificacionProps)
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
			onKeyDown={e =>
			{
				if (e.key === 'Enter' || e.key === ' ')
				{
					e.preventDefault();
					e.nativeEvent.stopPropagation();
					onClick();
				}
			}}
			role='button'
			tabIndex={0}
			className={`flex items-center justify-between p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-swiss/50 ${estiloFila}`}
		>
			<div className='flex items-center space-x-4 overflow-hidden mr-4'>
				{!notificacion.leida && <div className='w-2 h-2 rounded-full bg-swiss shrink-0 animate-pulse' />}
				<span className='w-52 truncate'>{notificacion.remitente.nombreUsuario}</span>
				<p className='truncate text-sm'>{notificacion.mensaje}</p>
			</div>
			<div className='text-xs text-gray-400 whitespace-nowrap'>{fechaFormateada}</div>
		</div>
	);
}
