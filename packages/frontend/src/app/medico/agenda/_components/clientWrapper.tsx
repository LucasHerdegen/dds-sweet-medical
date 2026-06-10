import {
	definirDisponibilidad,
	DisponibilidadHoraria,
	eliminarDisponibilidad,
	modificarDisponibilidad,
	obtenerDisponibilidades
} from '@/clients/disponibilidadHoraria';
import { AppError } from '@/errors/base.errors';
import { NotificationInstance } from 'antd/es/notification/interface';
import { haySolapamiento } from './utils/horarios';
import { State } from './utils/types';

export async function cargarDisponibilidades(
	estadoCarga: State<boolean>,
	estadoDisponibilidades: State<DisponibilidadHoraria[]>,
	notificacion: NotificationInstance
)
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
}

export function removerDisponibilidad(
	disponibilidad: DisponibilidadHoraria,
	estadoCarga: State<boolean>,
	estadoDisponibilidades: State<DisponibilidadHoraria[]>,
	notificacion: NotificationInstance
)
{
	return async () =>
	{
		estadoCarga.setValor(true);
		try
		{
			const disponibilidades = await eliminarDisponibilidad(disponibilidad);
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
}

export function guardarDisponibilidad(
	estadoCargando: State<boolean>,
	estadoModal: State<boolean>,
	estadoDisponibilidades: State<DisponibilidadHoraria[]>,
	disponibilidad: DisponibilidadHoraria,
	notificacion: NotificationInstance
)
{
	return async () =>
	{
		if (
			disponibilidad.id === ''
			&& estadoDisponibilidades.valor.some(d =>
				d.dia == disponibilidad.dia
				&& haySolapamiento(d.horaDesde, d.horaHasta, disponibilidad.horaDesde, disponibilidad.horaHasta)
			)
		)
		{
			notificacion.error({
				title: 'Error',
				description: 'Existe un solapamiento entre disponibilidades',
				placement: 'bottomRight'
			});
			return;
		}
		estadoCargando.setValor(true);
		estadoModal.setValor(false);

		let disponibilidadesActualizadas;

		const operarDisponibilidad = disponibilidad.id !== '' ? modificarDisponibilidad : definirDisponibilidad;

		try
		{
			disponibilidadesActualizadas = await operarDisponibilidad(disponibilidad);
			estadoDisponibilidades.setValor(disponibilidadesActualizadas);
		} catch (error)
		{
			if (error instanceof AppError)
			{
				notificacion.error({
					title: 'Error',
					description: error.message,
					placement: 'bottomRight'
				});
				estadoModal.setValor(true);
			}
		} finally
		{
			estadoCargando.setValor(false);
		}

		if (
			estadoDisponibilidades.valor.some(d =>
				d.dia === disponibilidad.dia
				&& (d.horaDesde == disponibilidad.horaHasta || d.horaHasta == disponibilidad.horaDesde)
				&& d.sede !== disponibilidad.sede
			)
		)
		{
			notificacion.warning({
				title: 'Advertencia',
				description: 'Existen dos disponibilidades continuas en distintas sedes',
				duration: 15,
				placement: 'bottomRight'
			});
		}
	};
}
