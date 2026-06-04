'use client';
import { DiaSemana, DisponibilidadHoraria, obtenerDisponibilidades } from '@/clients/disponibilidadHoraria';
import { AppError } from '@/errors/base.errors';
import { NotificationInstance } from 'antd/es/notification/interface';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import DropDown from './basicos/DropDown';
import ColumnaDia from './columnas/ColumnaDia';
import { State } from './utils/types';

interface GrillaDiasProps
{
	estadoDisponibilidades: State<DisponibilidadHoraria[]>;
	estadoNuevaDisponibilidad: State<DisponibilidadHoraria>;
	estadoCarga: State<boolean>;
	esTelefono: boolean;
	notificacion: NotificationInstance;
	setEstadoModal: Dispatch<SetStateAction<boolean>>;
	horarios: string[];
	longitudTiempo: number;
}

function GrillaDias(
	{
		estadoCarga,
		notificacion,
		estadoDisponibilidades,
		esTelefono,
		horarios,
		longitudTiempo,
		setEstadoModal,
		estadoNuevaDisponibilidad
	}: GrillaDiasProps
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
					notificacion.error({
						title: 'Error a la hora de obtener disponibilidades',
						description: error.message,
						placement: 'bottomRight'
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
					onClick={horario => e =>
					{
						setEstadoModal(true);
						estadoNuevaDisponibilidad.setValor({
							id: '',
							dia: diaSeleccionado.toLocaleLowerCase() as DiaSemana,
							horaDesde: horario,
							horaHasta: horario,
							sede: { id: '', nombre: '', direccion: '' },
							servicio: { id: '', nombre: '', tipo: 'especialidad' }
						});
					}}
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
						onClick={horario => e =>
						{
							setEstadoModal(true);
							estadoNuevaDisponibilidad.setValor({
								id: '',
								dia: dia.toLocaleLowerCase() as DiaSemana,
								horaDesde: horario,
								horaHasta: horario,
								sede: { id: '', nombre: '', direccion: '' },
								servicio: { id: '', nombre: '', tipo: 'especialidad' }
							});
						}}
						longitudTiempo={longitudTiempo}
						horarios={horarios}
					>
					</ColumnaDia>
				))}
			</div>
		);
}

export default GrillaDias;
