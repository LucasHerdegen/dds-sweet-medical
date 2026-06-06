import ReservarTurnoPage from '../ReservarTurnosPage';

export default async function ReservarTurnos({ params }: { params: Promise<{ id: string; }>; })
{
	const resolvedParam = await params;
	const idDelTurno = resolvedParam.id;
	return <ReservarTurnoPage id={idDelTurno}></ReservarTurnoPage>;
}
