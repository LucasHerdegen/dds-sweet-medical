import { haySolapamiento } from '@/utils/gestionHorarios';
import { DisponibilidadHoraria } from '@/utils/types/DisponibilidadHoraria';
import { Alert } from 'antd';
import { BsExclamationCircle } from 'react-icons/bs';

interface ModalErrorDeSolapamientoProps
{
	disponibildiades: DisponibilidadHoraria[];
	disponibilidad: DisponibilidadHoraria;
}

export function existeErrorDeSolapamiento(
	disponibilidades: DisponibilidadHoraria[],
	disponibilidad: DisponibilidadHoraria
): boolean
{
	return disponibilidades.some(d =>
		d.dia == disponibilidad.dia
		&& haySolapamiento(d.horaDesde, d.horaHasta, disponibilidad.horaDesde, disponibilidad.horaHasta)
		&& d.id !== disponibilidad.id
	);
}

function ModalErrorDeSolapamiento({ disponibildiades, disponibilidad }: ModalErrorDeSolapamientoProps)
{
	return existeErrorDeSolapamiento(disponibildiades, disponibilidad) && (
		<Alert
			title='Conflicto con una disponibilidad existente'
			description='La disponibilidad que se esta definiendo tiene un conflicto horario con una disponibilidad ya definida'
			type='error'
			showIcon
			icon={<BsExclamationCircle />}
			style={{ marginBottom: 24 }}
		/>
	);
}

export default ModalErrorDeSolapamiento;
