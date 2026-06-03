import { DisponibilidadHoraria } from './utils/types';

interface TarjetaDisponibilidadProps
{
	disponibilidadHoraria: DisponibilidadHoraria;
	posicionTop: number;
	altura: number;
}

function TarjetaDisponibilidad({ disponibilidadHoraria, posicionTop, altura }: TarjetaDisponibilidadProps)
{
	return (
		<div
			className='absolute left-1 right-1 bg-[#D31245] border border-[#b00e39] text-white text-xs rounded shadow-sm p-1.5 overflow-hidden flex flex-col justify-start pointer-events-auto transition-transform hover:scale-[1.02] cursor-pointer'
			style={{
				top: `${posicionTop}px`,
				height: `${altura}px`
			}}
		>
			<span className='font-bold opacity-80 mb-0.5'>
				{disponibilidadHoraria.horario} ({disponibilidadHoraria.duracion})
			</span>
		</div>
	);
}

export default TarjetaDisponibilidad;
