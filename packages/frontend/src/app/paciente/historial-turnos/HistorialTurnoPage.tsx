'use client';
import { Turno } from '@/app/types/Turno';
import Button from '@/components/ui/Button';
import TurnoCard from '@/components/ui/TurnoCard';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { turnosEj } from '../mis-turnos/mockdata/TurnosEj';
import { colorPorEstado } from '../utils/ColorPorEstado';

export default function HistorialTurnoPage({ idDelTurno }: { idDelTurno: string; })
{
	const [turno, setTurno] = useState<Turno | null>(null);

	const router = useRouter();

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

	if (!turno)
	{
		return <p>Cargando...</p>;
	}

	return (
		<div className='p-8 max-w-2xl mx-auto'>
			<Button text='Volver' onClick={() => router.back()} className='mb-6' />

			<TurnoCard turno={turno} />

			<h2 className='text-lg font-bold text-gray-800 mt-8 mb-5'>Historial de cambios</h2>

			<div className='border-l-2 border-gray-200 pl-6 ml-3'>
				{turno.historialEstado.map((cambio, index) => (
					<div key={index} className='flex flex-row gap-4 items-start mb-6'>
						<div
							className={`w-4 h-4 rounded-full ${
								colorPorEstado[cambio.estado].punto
							} mt-1 -ml-[33px] border-2 border-white shrink-0`}
						/>
						<div className='flex flex-col'>
							<span className='font-bold text-lg text-gray-800'>{cambio.estado}</span>
							<span className='text-sm text-gray-500'>
								{new Date(cambio.fechaHoraIngreso).toLocaleString()}
							</span>
							<span className='text-sm text-gray-500'>
								Modificado por: {cambio.usuario?.nombreUsuario ?? 'Sistema'}
							</span>
							<span className='text-sm text-gray-500'>Motivo: {cambio.motivo}</span>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
