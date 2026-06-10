'use client';
import {
	DiaSemana,
	DisponibilidadHoraria,
	eliminarDisponibilidad,
	obtenerDisponibilidades
} from '@/clients/disponibilidadHoraria';
import { AppError } from '@/errors/base.errors';
import { NotificationInstance } from 'antd/es/notification/interface';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import DropDown from '../basicos/DropDown';
import TarjetaDisponibilidad from '../tarjetaDisponibilidad/TarjetaDisponibilidad';
import { State } from '../utils/types';
import ColumnaDia from './ColumnaDia';

interface GrillaDiasProps
{
	estadoDisponibilidades: State<DisponibilidadHoraria[]>;
	estadoNuevaDisponibilidad: State<DisponibilidadHoraria>;
	estadoCarga: State<boolean>;
	esTelefono: boolean;
	notificacion: NotificationInstance;
	setEstadoModal: Dispatch<SetStateAction<boolean>>;
}

const removerDisponibilidad = (
	disponibilidad: DisponibilidadHoraria,
	estadoCarga: State<boolean>,
	notificacion: NotificationInstance,
	estadoDisponibilidades: State<DisponibilidadHoraria[]>
) =>
async () =>
{
	estadoCarga.setValor(true);
	let disponibilidades;
	try
	{
		disponibilidades = await eliminarDisponibilidad(disponibilidad);
		estadoDisponibilidades.setValor(disponibilidades);
	} catch (error: any)
	{
		if (error instanceof AppError)
		{
			notificacion.error({
				title: 'Error a la hora de Eliminar Disponibilidades',
				description: error.message,
				placement: 'bottomRight'
			});
		}
	} finally
	{
		estadoCarga.setValor(false);
	}
};

function GrillaDias(
	{
		estadoCarga,
		notificacion,
		estadoDisponibilidades,
		esTelefono,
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
					nombreDia={diaSeleccionado}
					onClick={horario => e =>
					{
						estadoNuevaDisponibilidad.setValor({
							id: '',
							dia: diaSeleccionado.toLocaleLowerCase() as DiaSemana,
							horaDesde: horario,
							horaHasta: horario,
							sede: { id: '', nombre: '', direccion: '' },
							servicio: { id: '', nombre: '', tipo: 'especialidad' }
						});
						setEstadoModal(true);
					}}
				>
					{estadoDisponibilidades.valor.filter(d => d.dia === diaSeleccionado.toLocaleLowerCase() as DiaSemana)
						.map(
							disponibilidad => (
								<TarjetaDisponibilidad
									onClick={e =>
									{
										estadoNuevaDisponibilidad.setValor(disponibilidad);
										setEstadoModal(true);
									}}
									key={disponibilidad.id}
									disponibilidadHoraria={disponibilidad}
									removerDisponibilidad={removerDisponibilidad(
										disponibilidad,
										estadoCarga,
										notificacion,
										estadoDisponibilidades
									)}
								/>
							)
						)}
				</ColumnaDia>
			</div>
		)
		: (
			<div className='dias-container grid grid-cols-7 flex-1'>
				{diasDeLaSemana.map(dia => (
					<ColumnaDia
						key={dia}
						dia={dia}
						nombreDia={dia}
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
					>
						{estadoDisponibilidades.valor.filter(d => d.dia === dia.toLocaleLowerCase() as DiaSemana).map(
							disponibilidad => (
								<TarjetaDisponibilidad
									onClick={e =>
									{
										estadoNuevaDisponibilidad.setValor(disponibilidad);
										setEstadoModal(true);
									}}
									key={disponibilidad.id}
									disponibilidadHoraria={disponibilidad}
									removerDisponibilidad={removerDisponibilidad(
										disponibilidad,
										estadoCarga,
										notificacion,
										estadoDisponibilidades
									)}
								/>
							)
						)}
					</ColumnaDia>
				))}
			</div>
		);
}

export default GrillaDias;
