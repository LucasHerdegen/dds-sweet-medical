'use client';
import { useEffect, useState } from 'react';
import DropDown from './basicos/DropDown';
import ColumnaDia from './columnas/ColumnaDia';

interface GrillaDiasProps
{
	esTelefono: boolean;
	horarios: string[];
	longitudTiempo: number;
}

function GrillaDias({ esTelefono, horarios, longitudTiempo }: GrillaDiasProps)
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

	const [diaSeleccionado, setDiaSeleccionado] = useState(diasDeLaSemana[0]);

	return esTelefono
		? (
			<div className='dias-container grid flex-1'>
				<ColumnaDia
					dia={
						<DropDown
							opcion={diaSeleccionado}
							setOpcion={setDiaSeleccionado}
							opciones={diasDeLaSemana}
						>
						</DropDown>
					}
					longitudTiempo={longitudTiempo}
					horarios={horarios}
				>
				</ColumnaDia>
			</div>
		)
		: (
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
		);
}

export default GrillaDias;
