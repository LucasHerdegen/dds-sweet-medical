'use client';

import type { Turno } from '@/types/turno';
import TurnoCard from './TurnoCard';

interface Props
{
	turnos: Turno[];
}

export default function TurnoList({ turnos }: Props)
{
	return (
		<div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'>
			{turnos.map(turno => (
				<div key={turno.id} className='animate-fade-in-up'>
					<TurnoCard turno={turno} />
				</div>
			))}
		</div>
	);
}
