import { HORARIOS, LONGITUD_TIEMPO } from '@/utils/gestionHorarios';
import Columna from '../basicos/Columna';
import EntradaColumna from '../basicos/EntradaColumna';

function ColumnaHorarios()
{
	return (
		<Columna
			titulo='Horarios'
			tituloClassName='text-gray-500'
			columnaClassName='bg-gray-50/50 sticky left-0 z-20 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]'
			aria_label='Columna de'
		>
			{HORARIOS.map(horario => (
				<EntradaColumna
					key={horario}
					width={80}
					height={LONGITUD_TIEMPO}
					className='text-lg font-medium text-gray-500'
					aria_label={`Fila de horario ${horario}`}
				>
					{horario}
				</EntradaColumna>
			))}
		</Columna>
	);
}

export default ColumnaHorarios;
