'use client';
import Button from '@/components/ui/Button';
import { Toast } from '@/components/ui/CustomToast';
import EmptyState from '@/components/ui/EmptyState';
import TurnoCard from '@/components/ui/TurnoCard';
import { formatearCosto } from '@/components/ui/TurnoCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { useCarrito } from '@/custom-hooks/useCarrito';
import { useUser } from '@/custom-hooks/useUser';
import { getTurno } from '@/services/turnos.service';
import { Turno } from '@/utils/types/Turno';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaCartPlus } from 'react-icons/fa';

export default function ReservarTurnoPage({ id }: { id: string; })
{
	const router = useRouter();
	const { user } = useUser();
	const [turno, setTurno] = useState<Turno | null>(null);
	const [loading, setLoading] = useState<boolean>(true);

	const PACIENTE_ID = user.rolId || '';
	const idReservado = id;

	useEffect(() =>
	{
		const fetchTurno = async () =>
		{
			try
			{
				const turnoEncontrado = await getTurno(idReservado);
				setTurno(turnoEncontrado.data);
			} catch (error)
			{
				console.log(error);
			} finally
			{
				setLoading(false);
			}
		};
		fetchTurno();
	}, []);

	const { addToCarrito, turnoEstaAgregado } = useCarrito();

	const handleAddCarrito = (turno: Turno) =>
	{
		addToCarrito(turno);
		Toast.fire({ title: 'Turno agregado al carrito.', icon: 'success' });
	};

	if (loading)
	{
		return (
			<div className='flex h-[80vh] items-center justify-center'>
				<LoadingSpinner message='Buscando detalles del turno...' />
			</div>
		);
	}

	if (!turno)
	{
		return (
			<div className='flex flex-col items-center gap-4 mt-8'>
				<EmptyState
					title='Turno no disponible'
					description='El turno que querés reservar no se encuentra disponible.'
				/>
				<Button text='Volver a buscar' onClick={() => router.back()} />
			</div>
		);
	}

	return (
		<div className='max-w-md mx-auto p-6 space-y-4'>
			<Button text='Volver' onClick={() => router.back()} className='mb-2' />

			<TurnoCard turno={turno} />

			<div className='bg-white rounded-2xl border border-border shadow-sm p-5 space-y-3'>
				<h3 className='text-sm font-bold text-foreground'>Detalle de cobertura</h3>

				<div className='flex justify-between text-sm'>
					<span className='text-muted'>Costo del turno</span>
					<span className='text-foreground'>{formatearCosto(turno.costoBase)}</span>
				</div>

				<div className='flex justify-between text-sm'>
					<span className='text-muted'>Cubre tu plan ({turno.nivelCobertura})</span>
					<span className='text-green-600'>-{formatearCosto(turno.costoBase - turno.costo)}</span>
				</div>

				<div className='flex justify-between pt-3 border-t border-border'>
					<span className='font-bold text-foreground'>Total a pagar</span>
					<span className='text-lg font-bold text-swiss'>{formatearCosto(turno.costo)}</span>
				</div>

				<Button
					text='Agregar'
					icono={<FaCartPlus />}
					onClick={() => handleAddCarrito(turno)}
					disabled={turnoEstaAgregado(turno)}
				/>
			</div>
		</div>
	);
}
