import { ReactNode } from 'react';
import Columna from '../basicos/Columna';
import EntradaColumna from '../basicos/EntradaColumna';

interface ColumnaDiaProp
{
	dia: string;
	horarios: string[];
	longitudTiempo: number;
	children?: ReactNode;
}

function ColumnaDia({ dia, horarios, longitudTiempo }: ColumnaDiaProp)
{
	return (
		<>
			<Columna
				key={dia}
				titulo={dia}
				tituloClassName='text-gray-700'
				columnaClassName='last:border-r-0 min-w-[120px]'
			>
				<div className='disponibilidades-container flex flex-col relative'>
					{horarios.map((horario, index) => (
						<EntradaColumna
							key={index}
							height={longitudTiempo}
							className='relative group transition-colors duration-200 hover:bg-[#D31245]/10 cursor-pointer'
						>
							<span className='opacity-0 group-hover:opacity-100 text-[#D31245] text-xs font-semibold'>
								+ Agregar
							</span>
						</EntradaColumna>
					))}
				</div>
			</Columna>
		</>
	);
}

export default ColumnaDia;
