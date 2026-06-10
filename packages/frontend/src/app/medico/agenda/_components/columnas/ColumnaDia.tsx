'use client';

import { DisponibilidadHoraria } from '@/clients/disponibilidadHoraria';
import { ReactNode } from 'react';
import Columna from '../basicos/Columna';
import EntradaColumna from '../basicos/EntradaColumna';
import { HORARIOS, LONGITUD_TIEMPO, State } from '../utils/types';

interface ColumnaDiaProp
{
	dia: ReactNode;
	nombreDia: string;
	children?: ReactNode;
	onClick: (horario: string) => (event: React.MouseEvent<HTMLDivElement>) => void;
}

function ColumnaDia(
	{ dia, nombreDia, onClick, children }: ColumnaDiaProp
)
{
	return (
		<>
			<Columna
				titulo={dia}
				tituloClassName='text-gray-700'
				columnaClassName='last:border-r-0 min-w-[120px]'
				aria_label={`Columna dia`}
			>
				<div className='disponibilidades-container flex flex-col relative'>
					{HORARIOS.map((horario, index) => (
						<EntradaColumna
							key={index}
							onClick={onClick(horario)}
							height={LONGITUD_TIEMPO}
							aria-label={`Dia ${nombreDia} horario ${horario} `}
							className='relative group transition-colors duration-200 hover:bg-[#D31245]/10 cursor-pointer '
						>
							<span
								tabIndex={0}
								aria-label={`Dia ${nombreDia} horario ${horario} `}
								className='opacity-0 group-hover:opacity-100 text-[#D31245] text-xs font-semibold'
							>
								+ Agregar
							</span>
						</EntradaColumna>
					))}
					<div className='absolute top-0 left-0 w-full h-full pointer-events-none'>
						{children}
					</div>
				</div>
			</Columna>
		</>
	);
}

export default ColumnaDia;
