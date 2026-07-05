import { Servicio, TipoServicio } from '@/services/servicios';

export interface RequestServicio
{
	nombre: string;
	tipo: TipoServicio;
}

export function toRequestServicio(servicio: Servicio): RequestServicio
{
	return {
		nombre: servicio.nombre,
		tipo: servicio.tipo
	};
}
