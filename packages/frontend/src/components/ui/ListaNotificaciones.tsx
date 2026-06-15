import React from 'react';
import { Notificacion } from '../../utils/types/notificacion';
import { TarjetaNotificacion } from './TarjetaNotificacion';

interface ListaNotificacionesProps
{
	notificaciones: Notificacion[];
	onNotificacionClick: (notificacion: Notificacion) => void;
}

export const ListaNotificaciones: React.FC<ListaNotificacionesProps> = ({ notificaciones, onNotificacionClick }) =>
{
	if (notificaciones.length === 0)
	{
		return (
			<div className='flex flex-col items-center justify-center p-8 text-gray-500 text-center'>
				<p className='text-sm font-medium'>No tienes notificaciones en esta sección.</p>
			</div>
		);
	}

	return (
		<div className='flex flex-col bg-white rounded-md shadow-inner'>
			{notificaciones.map(noti => (
				<TarjetaNotificacion
					key={noti.id}
					notificacion={noti}
					onClick={() => onNotificacionClick(noti)}
				/>
			))}
		</div>
	);
};
