'use client';
import { DisponibilidadHoraria, obtenerDisponibilidades } from '@/clients/disponibilidadHoraria';
import { AppError } from '@/errors/base.errors';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import DropDown from './basicos/DropDown';
import ColumnaDia from './columnas/ColumnaDia';
import { EstadoAviso, State } from './utils/types';

interface GrillaDiasProps
{
	estadoDisponibilidades: State<DisponibilidadHoraria[]>;
	estadoCarga: State<boolean>;
	esTelefono: boolean;
	estadoError: State<EstadoAviso>;
	horarios: string[];
	longitudTiempo: number;
}

function GrillaDias(
	{ estadoCarga, estadoError, estadoDisponibilidades, esTelefono, horarios, longitudTiempo }: GrillaDiasProps
)
{
	useEffect(() =>
	{
		const cargarDisponibilidades = async () =>
		{
			estadoCarga.setValor(true);
			try
			{
				const disponibilidadesObtenidas = await obtenerDisponibilidades();
				estadoDisponibilidades.setValor(disponibilidadesObtenidas);
			} catch (error: any)
			{
				if (error instanceof AppError)
				{
					estadoError.setValor({
						activo: true,
						mensaje: error.message
					});
				}
			} finally
			{
				estadoCarga.setValor(false);
			}
		};

		cargarDisponibilidades();
	}, []);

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
