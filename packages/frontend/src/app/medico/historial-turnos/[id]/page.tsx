'use client';

import HistorialTurno from '@/components/ui/HistorialTurno';
import { getTurnoMedico } from '@/services/turnos.service';
import { use } from 'react';

// eslint-disable-next-line @next/next/no-async-client-component
export default function HistorialTurnos({ params }: { params: Promise<{ id: string; }>; })
{
	const { id } = use(params);
	return (
		<div className='p-8 max-w-6xl mx-auto bg-white rounded-xl shadow-md mt-10'>
			<HistorialTurno id={id} getTurno={getTurnoMedico} />
		</div>
	);
}
