import React from 'react';
import { Notificacion } from '../../utils/types/notificacion';

interface ModalNotificacionProps
{
	notificacion: Notificacion | null;
	onClose: () => void;
	onMarkAsRead: (id: string) => Promise<void>;
}

export const ModalNotificacion: React.FC<ModalNotificacionProps> = ({ notificacion, onClose, onMarkAsRead }) =>
{
	if (!notificacion) return null;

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
		<div className='fixed inset-0 bg-slate-950/70 backdrop-blur-[1px] flex items-center justify-center z-50 p-4'>
			<div className='bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative'>
				<button
					onClick={onClose}
					className='absolute top-3 right-3 text-gray-400 hover:text-gray-600 font-bold cursor-pointer'
				>
					✕
				</button>
				<div className='mb-4'>
					<h3 className='text-lg font-bold text-black-700'>
						{notificacion.remitente.nombreUsuario}
					</h3>
					<span className='text-xs text-gray-400'>
						{fechaFormateada}
					</span>
				</div>
				<div className='border-t border-b border-gray-100 py-4 mb-4'>
					<p className='text-gray-700 text-sm whitespace-pre-wrap'>
						{notificacion.mensaje}
					</p>
				</div>
				<div className='flex justify-end space-x-2'>
					{!notificacion.leida && (
						<button
							onClick={() => onMarkAsRead(notificacion.id)}
							className='bg-swiss text-white text-xs hover:text-gray-500 font-bold px-4 py-2 rounded transition-colors cursor-pointer'
						>
							Marcar como leída
						</button>
					)}

					<button
						onClick={onClose}
						className='bg-gray-100 text-gray-700 border border-gray-200 text-xs hover:bg-gray-200 hover:text-gray-900 font-bold px-4 py-2 rounded transition-colors cursor-pointer'
					>
						Cerrar
					</button>
				</div>
			</div>
		</div>
	);
};
