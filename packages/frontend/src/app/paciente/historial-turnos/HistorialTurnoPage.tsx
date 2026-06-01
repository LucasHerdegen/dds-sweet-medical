'use client';
import { Turno } from '@/app/types/Turno';
import { useEffect, useState } from 'react';
import { turnosEj } from '../mis-turnos/mockdata/TurnosEj';

export default function HistorialTurnoPage({ idDelTurno }: { idDelTurno: string; })
{
	const [turno, setTurno] = useState<Turno | null>(null);

	useEffect(() =>
	{
		const guardado = sessionStorage.getItem(idDelTurno);
		if (!guardado)
		{
			const turno = turnosEj.find(t => t.id === idDelTurno);
			setTurno(turno ?? null);
		} else
		{
			setTurno(JSON.parse(guardado));
		}
	}, []);

	const colorPorEstado: Record<string, string> = {
		'CONFIRMADO': 'bg-green-500',
		'CANCELADO': 'bg-red-500',
		'RESERVADO': 'bg-blue-500',
		'DISPONIBLE': 'bg-gray-400',
		'REALIZADO': 'bg-purple-500'
	};

	if (!turno)
	{
		return <p>Cargando...</p>;
	}

	return (
		<div>
			{turno.historialEstado.map((cambio, index) => (
				<div key={index} className='flex flex-row gap-4 items-start mb-6'>
					<div
						className={`w-4 h-4 rounded-full ${
							colorPorEstado[cambio.estado]
						} mt-1 -ml-[25px] border-2 border-white`}
					>
					</div>
					<div className='flex flex-col'>
						<span className='font-bold text-lg text-gray-800'>{cambio.estado}</span>
						<span className='text-sm text-gray-500'>{new Date(cambio.fechaHoraIngreso).toLocaleString()}</span>
						<span className='text-sm text-gray-500'>
							Modificado por: {cambio.usuario?.nombreUsuario ?? 'Sistema'}
						</span>
						<span className='text-sm text-gray-500'>Motivo: {cambio.motivo}</span>
					</div>
				</div>
			))}
		</div>
	);
}
