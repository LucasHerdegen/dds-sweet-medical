import Columna from './basicos/Columna';
import ColumnaDia from './columnas/ColumnaDia';

interface GrillaDiasProps
{
	horarios: string[];
	longitudTiempo: number;
}

function GrillaDias({ horarios, longitudTiempo }: GrillaDiasProps)
{
	const diasDeLaSemana = [
		'Lunes',
		'Martes',
		'Miércoles',
		'Jueves',
		'Viernes',
		'Sábado',
		'Domingo'
	];

	return (
		<>
			<div className='dias-container grid grid-cols-7 flex-1'>
				{diasDeLaSemana.map(dia => (
					<ColumnaDia
						key={dia}
						dia={dia}
						longitudTiempo={longitudTiempo}
						horarios={horarios}
					>
					</ColumnaDia>
				))}
			</div>
		</>
	);
}

export default GrillaDias;
