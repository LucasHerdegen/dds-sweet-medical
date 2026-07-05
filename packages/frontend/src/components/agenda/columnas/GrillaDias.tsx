'use client';
import { medicosService } from '@/services/medicos.service';
import { State } from '@/utils/State';
import { DiaSemana, DisponibilidadHoraria } from '@/utils/types/DisponibilidadHoraria';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import DropDown from '../basicos/DropDown';
import TarjetaDisponibilidad from '../tarjetaDisponibilidad/TarjetaDisponibilidad';
import { DisponibilidadesClientWrapper } from '../wrappers/DIsponibilidadesClientWrapper';
import ColumnaDia from './ColumnaDia';

interface GrillaDiasProps
{
	estadoDisponibilidades: State<DisponibilidadHoraria[]>;
	estadoNuevaDisponibilidad: State<DisponibilidadHoraria>;
	disponibilidadesClient: DisponibilidadesClientWrapper;
	esTelefono: boolean;
	setEstadoModal: Dispatch<SetStateAction<boolean>>;
}

function GrillaDias(
	{
		estadoDisponibilidades,
		disponibilidadesClient,
		esTelefono,
		setEstadoModal,
		estadoNuevaDisponibilidad
	}: GrillaDiasProps
)
{
	const diasDeLaSemana = [
		'Lunes',
		'Martes',
		'Miercoles',
		'Jueves',
		'Viernes',
		'Sabado',
		'Domingo'
	];

	const [diaSeleccionado, setDiaSeleccionado] = useState(diasDeLaSemana[0]);

	return esTelefono
		? (
			<section aria-label="Grilla de días" className='dias-container grid flex-1'>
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
									removerDisponibilidad={() => disponibilidadesClient.remover(disponibilidad)}
								/>
							)
						)}
				</ColumnaDia>
			</section>
		)
		: (
			<section aria-label="Grilla de días" className='dias-container grid grid-cols-7 flex-1'>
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
									removerDisponibilidad={() => disponibilidadesClient.remover(disponibilidad)}
								/>
							)
						)}
					</ColumnaDia>
				))}
			</section>
		);
}

export default GrillaDias;
