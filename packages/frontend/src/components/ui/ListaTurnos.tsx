'use client';

import { useCarrito } from '@/custom-hooks/useCarrito';
import type { Turno } from '@/types/turno';
import { FaCartPlus } from 'react-icons/fa';
import Button from './Button';
import TurnoCard from './TurnoCard';

interface Props
{
	turnos: Turno[];
}

export default function TurnoList({ turnos }: Props)
{
	const { addToCarrito } = useCarrito();

	return (
		<div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'>
			{turnos.map(turno => (
				<div key={turno.id} className='animate-fade-in-up'>
					<TurnoCard
						turno={turno}
						ButtonCarrito={
							<Button
								text='Agregar'
								icono={<FaCartPlus />}
								onClick={() => addToCarrito(turno)}
							/>
						}
					/>
				</div>
			))}
		</div>
	);
}
