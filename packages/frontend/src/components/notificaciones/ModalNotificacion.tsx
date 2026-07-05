'use client';

import { useEffect, useRef } from 'react';
import { Notificacion } from '../../utils/types/notificacion';
import Button from '../ui/Button';

interface ModalNotificacionProps
{
	notificacion: Notificacion | null;
	onClose: () => void;
	onMarkAsRead: (id: string) => Promise<void>;
}

export default function ModalNotificacion({ notificacion, onClose, onMarkAsRead }: ModalNotificacionProps)
{
	const modalRef = useRef<HTMLDivElement>(null);

	useEffect(() =>
	{
		if (!notificacion) return;

		const elementoPrevioEnfocado = document.activeElement as HTMLElement;

		modalRef.current?.focus();

		const handleKeyDown = (e: KeyboardEvent) =>
		{
			if (e.key === 'Escape')
			{
				onClose();
			} else if (e.key === 'Enter')
			{
				e.preventDefault();

				if (!notificacion.leida)
				{
					onMarkAsRead(notificacion.id);
				} else
				{
					onClose();
				}
			}
		};

		window.addEventListener('keydown', handleKeyDown);

		return () =>
		{
			window.removeEventListener('keydown', handleKeyDown);

			if (elementoPrevioEnfocado && typeof elementoPrevioEnfocado.focus === 'function')
			{
				elementoPrevioEnfocado.focus();
			}
		};
	}, [notificacion, onClose, onMarkAsRead]);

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
			<div
				ref={modalRef}
				tabIndex={-1}
				className='bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative outline-none'
			>
				<button
					onClick={onClose}
					aria-label='Cerrar detalle de notificación'
					className='absolute top-3 right-3 text-gray-400 hover:text-gray-600 font-bold cursor-pointer'
				>
					✕
				</button>
				<div className='mb-4'>
					<h3 className='text-lg font-bold text-gray-800'>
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
						<Button
							text='Marcar como leída'
							onClick={() => onMarkAsRead(notificacion.id)}
							className='text-xs !py-1.5 !px-3'
						/>
					)}
					<Button
						text='Cerrar'
						onClick={onClose}
						bgColor='bg-gray-100'
						textColor='text-gray-700'
						className='text-xs !py-1.5 !px-3 hover:bg-gray-200'
					/>
				</div>
			</div>
		</div>
	);
}
