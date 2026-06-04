'use client';

import { DisponibilidadHoraria, obtenerDisponibilidades } from '@/clients/disponibilidadHoraria';
import { ReactNode } from 'react';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import Columna from '../basicos/Columna';
import EntradaColumna from '../basicos/EntradaColumna';
import { State } from '../utils/types';

interface ColumnaDiaProp
{
	dia: ReactNode;
	horarios: string[];
	longitudTiempo: number;
	children?: ReactNode;
	onClick: (horario: string) => (event: React.MouseEvent<HTMLDivElement>) => void;
}

function ColumnaDia(
	{ dia, horarios, onClick, longitudTiempo }: ColumnaDiaProp
)
{
	return (
		<>
			<Columna
				titulo={dia}
				tituloClassName='text-gray-700'
				columnaClassName='last:border-r-0 min-w-[120px]'
			>
				<div className='disponibilidades-container flex flex-col relative'>
					{horarios.map((horario, index) => (
						<EntradaColumna
							key={index}
							onClick={onClick(horario)}
							height={longitudTiempo}
							className='relative group transition-colors duration-200 hover:bg-[#D31245]/10 cursor-pointer '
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
