import { Turno } from '@/app/types/Turno';
import React from 'react';

interface TurnoProps
{
	turno: Turno;
	children?: React.ReactNode;
}

export default function TurnoCard({ children, turno }: TurnoProps)
{
	const servicio = turno.practica ? turno.practica.nombre : turno.especialidad.nombre;
	return (
		<div className='border border-gray-200 p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 bg-white flex flex-col h-full'>
			<div className='flex justify-between items-start mb-3'>
				<div>
					<h3 className='font-bold text-xl text-gray-800'>{turno.medico.nombre}</h3>
					<p className='text-sm text-indigo-600 font-semibold'>{servicio}</p>
				</div>
				<span className='px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-xs font-bold tracking-wider uppercase shadow-sm'>
					{String(turno.estado)}
				</span>
			</div>

			<hr className='border-gray-100 mb-4' />

			<div className='space-y-2 mb-6 flex-grow'>
				<div className='flex items-center text-sm'>
					<span className='font-medium text-gray-400 w-20'>Fecha:</span>
					<span className='text-gray-700'>{new Date(turno.fechaHora).toLocaleString()}</span>
				</div>

				<div className='flex items-center text-sm'>
					<span className='font-medium text-gray-400 w-20'>Sede:</span>
					<span className='text-gray-700'>{turno.sede.nombre}</span>
				</div>

				<div className='flex items-center text-sm'>
					<span className='font-medium text-gray-400 w-20'>Costo:</span>

					<span className='font-semibold text-gray-800'>${turno.costo}</span>
				</div>
			</div>

			{children && (
				<div className='mt-auto pt-4 border-t border-gray-100 flex justify-end gap-3'>
					{children}
				</div>
			)}
		</div>
	);
}
