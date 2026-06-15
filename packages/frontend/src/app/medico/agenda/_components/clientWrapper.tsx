import {
	definirDisponibilidad,
	eliminarDisponibilidad,
	modificarDisponibilidad,
	obtenerDisponibilidades
} from '@/clients/disponibilidadHoraria';
import { AppError } from '@/errors/base.errors';
import { DisponibilidadHoraria } from '@/utils/DisponibilidadHoraria';
import { State } from '@/utils/State';
import { NotificationInstance } from 'antd/es/notification/interface';

export class DisponibilidadesClientWrapper
{
	constructor(
		private estadoCarga: State<boolean>,
		private estadoDisponibilidades: State<DisponibilidadHoraria[]>,
		private notificacion: NotificationInstance
	)
	{
	}

	public cargar()
	{
		this.callClient(obtenerDisponibilidades);
	}

	public remover(disponibilidad: DisponibilidadHoraria)
	{
		this.callClient(() => eliminarDisponibilidad(disponibilidad));
	}

	public guardar(disponibilidadHoraria: DisponibilidadHoraria, estadoModal: State<boolean>)
	{
		estadoModal.setValor(false);

		const operacion = disponibilidadHoraria.id === '' ? definirDisponibilidad : modificarDisponibilidad;
		this.callClient(() => operacion(disponibilidadHoraria), () => estadoModal.setValor(true));
	}

	private async callClient(
		clientCallback: () => Promise<DisponibilidadHoraria[]>,
		errorCallback?: (error: AppError) => void
	)
	{
		this.estadoCarga.setValor(true);
		try
		{
			const disponibilidades = await clientCallback();
			this.estadoDisponibilidades.setValor(disponibilidades);
		} catch (error: any)
		{
			if (error instanceof AppError)
			{
				this.notificacion.error({
					title: 'Error a la hora de obtener disponibilidades',
					description: error.message,
					placement: 'bottomRight'
				});
			}

			if (errorCallback)
				errorCallback(error);
		} finally
		{
			this.estadoCarga.setValor(false);
		}
	}
}
