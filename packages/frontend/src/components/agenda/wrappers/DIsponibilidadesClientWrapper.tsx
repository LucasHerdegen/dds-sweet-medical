import { AppError } from '@/errors/base.errors';
import {
	definirDisponibilidad,
	eliminarDisponibilidad,
	modificarDisponibilidad,
	obtenerDisponibilidades
} from '@/services/disponibilidadHoraria.service';
import { State } from '@/utils/State';
import { DisponibilidadHoraria } from '@/utils/types/DisponibilidadHoraria';
import { NotificationInstance } from 'antd/es/notification/interface';

export class DisponibilidadesClientWrapper
{
	public medicoId: string | undefined;

	constructor(
		private estadoCarga: State<boolean>,
		private estadoDisponibilidades: State<DisponibilidadHoraria[]>,
		private notificacion: NotificationInstance
	)
	{
	}

	public setMedicoId(id: string | undefined)
	{
		this.medicoId = id;
	}

	public cargar()
	{
		this.callClient(() => obtenerDisponibilidades(this.medicoId));
	}

	public remover(disponibilidad: DisponibilidadHoraria)
	{
		this.callClient(() => eliminarDisponibilidad(this.medicoId, disponibilidad));
	}

	public guardar(disponibilidadHoraria: DisponibilidadHoraria, estadoModal: State<boolean>)
	{
		estadoModal.setValor(false);

		const operacion = disponibilidadHoraria.id === '' ? definirDisponibilidad : modificarDisponibilidad;
		this.callClient(() => operacion(this.medicoId, disponibilidadHoraria), () => estadoModal.setValor(true));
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
