import HistorialTurnoPage from '../HistorialTurnoPage';

export default async function HistorialTurnos({ params }: { params: Promise<{ id: string; }>; })
{
	const resolvedParam = await params;
	const idDelTurno = resolvedParam.id;
	return (
		<div className='p-8 max-w-6xl mx-auto bg-white rounded-xl shadow-md mt-10'>
			<HistorialTurnoPage idDelTurno={idDelTurno} />
		</div>
	);
}
