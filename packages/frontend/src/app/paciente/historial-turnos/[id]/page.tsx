'use client';
import HistorialTurno from '@/components/ui/HistorialTurno';
import { getTurno } from '@/services/turnos.service';

// eslint-disable-next-line @next/next/no-async-client-component
export default async function HistorialTurnos({ params }: { params: Promise<{ id: string; }>; })
{
	const resolvedParam = await params;
	const idDelTurno = resolvedParam.id;
	return (
		<div className='p-8 max-w-6xl mx-auto bg-white rounded-xl shadow-md mt-10'>
			<HistorialTurno id={idDelTurno} getTurno={getTurno} />
		</div>
	);
}
