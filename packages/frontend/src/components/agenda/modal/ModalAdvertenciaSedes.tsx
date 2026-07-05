import { DisponibilidadHoraria } from '@/utils/types/DisponibilidadHoraria';
import { Alert } from 'antd';

interface ModalAdevertenciaSedesProps
{
	disponibilidades: DisponibilidadHoraria[];
	nuevaDisponibilidad: DisponibilidadHoraria;
}

function ModalAdevertenciaSedes({ disponibilidades, nuevaDisponibilidad }: ModalAdevertenciaSedesProps)
{
	const existeDiscontinuidadDeSedesEntreDisponibilidades = disponibilidades.some(d =>
		d.dia === nuevaDisponibilidad.dia
		&& (d.horaDesde == nuevaDisponibilidad.horaHasta
			|| d.horaHasta == nuevaDisponibilidad.horaDesde)
		&& d.sede.id !== nuevaDisponibilidad.sede.id
	);

	return existeDiscontinuidadDeSedesEntreDisponibilidades && (
		<Alert
			title='Disponibilidades continuas en distintas sedes'
			description='La disponibilidad que estás creando es adyacente a otra disponibilidad en otra sede'
			type='warning'
			showIcon
			style={{ marginBottom: 24 }}
		/>
	);
}

export default ModalAdevertenciaSedes;
