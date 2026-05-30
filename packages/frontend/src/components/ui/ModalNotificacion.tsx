import React from 'react';
import { Notificacion } from '../../app/types/notificacion';

interface ModalNotificacionProps
{
	notificacion: Notificacion | null;
	onClose: () => void;
	onMarkAsRead: (id: string) => Promise<void>;
}

export const ModalNotificacion: React.FC<ModalNotificacionProps> = ({ notificacion, onClose, onMarkAsRead }) =>
{
	if (!notificacion) return null;

	return (
		<div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
			<div className='bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative'>
				<button
					onClick={onClose}
					className='absolute top-3 right-3 text-gray-400 hover:text-gray-600 font-bold'
				>
					✕
				</button>
				<div className='mb-4'>
					<h3 className='text-lg font-bold text-gray-900'>
						{notificacion.remitente.nombre}
					</h3>
					<span className='text-xs text-gray-400'>
						{notificacion.fechaHoraCreacion}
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
							className='bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded transition-colors'
						>
							Marcar como leída
						</button>
					)}

					<button
						onClick={onClose}
						className='bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold px-4 py-2 rounded transition-colors'
					>
						Cerrar
					</button>
				</div>
			</div>
		</div>
	);
};
