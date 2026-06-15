'use client';
import Button from '@/components/ui/Button';
import { Toast } from '@/components/ui/CustomToast';
import EmptyState from '@/components/ui/EmptyState';
import TurnoCard from '@/components/ui/TurnoCard';
import { formatearCosto } from '@/components/ui/TurnoCard';
import { useCarrito } from '@/custom-hooks/useCarrito';
import { NivelCobertura } from '@/utils/types/Turno';
import { Turno } from '@/utils/types/Turno';
import { useRouter } from 'next/navigation';
import { FaCartPlus } from 'react-icons/fa';
import { TurnosDisponibles } from './TurnosDisponibles';

export default function ReservarTurnoPage({ id }: { id: string; })
{
	const router = useRouter();
	const idReservado = id;
	const turnoDisponible = TurnosDisponibles.find(t => t.id == idReservado);

	const { addToCarrito, turnoEstaAgregado } = useCarrito();

	const handleAddCarrito = (turno: Turno) =>
	{
		addToCarrito(turno);
		Toast.fire({ title: 'Turno agregado al carrito.', icon: 'success' });
	};

	if (!turnoDisponible)
	{
		return (
			<div className='flex flex-col items-center gap-4'>
				<EmptyState
					title='Turno no disponible'
					description='El turno que querés reservar no se encuentra disponible.'
				/>
				<Button text='Volver a buscar' onClick={() => router.back()} />
			</div>
		);
	}

	const porcentajeCobertura: Record<NivelCobertura, number> = {
		total: 1,
		parcial: 0.5,
		noCubierta: 0
	};

	const montoCubierto = turnoDisponible.costo * porcentajeCobertura[turnoDisponible.nivelCobertura];

	const copago = turnoDisponible.costo - montoCubierto;

	return (
		<div className='max-w-md mx-auto p-6 space-y-4'>
			<Button text='Volver' onClick={() => router.back()} className='mb-2' />

			<TurnoCard turno={turnoDisponible} />

			<div className='bg-white rounded-2xl border border-border shadow-sm p-5 space-y-3'>
				<h3 className='text-sm font-bold text-foreground'>Detalle de cobertura</h3>

				<div className='flex justify-between text-sm'>
					<span className='text-muted'>Costo del turno</span>
					<span className='text-foreground'>{formatearCosto(turnoDisponible.costo)}</span>
				</div>

				<div className='flex justify-between text-sm'>
					<span className='text-muted'>Cubre tu plan ({turnoDisponible.nivelCobertura})</span>
					<span className='text-green-600'>-{formatearCosto(montoCubierto)}</span>
				</div>

				<div className='flex justify-between pt-3 border-t border-border'>
					<span className='font-bold text-foreground'>Total a pagar</span>
					<span className='text-lg font-bold text-swiss'>{formatearCosto(copago)}</span>
				</div>

				<Button
					text='Agregar'
					icono={<FaCartPlus />}
					onClick={() => handleAddCarrito(turnoDisponible)}
					disabled={turnoEstaAgregado(turnoDisponible)}
				/>
			</div>
		</div>
	);
}
