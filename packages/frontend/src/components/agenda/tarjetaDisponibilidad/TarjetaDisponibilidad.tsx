import { convertirAMinutos } from '@/utils/gestionHorarios';
import { INTERVALO_HORARIO, LONGITUD_TIEMPO } from '@/utils/gestionHorarios';
import { DisponibilidadHoraria } from '@/utils/types/DisponibilidadHoraria';
import { AppstoreOutlined, DeleteOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Typography } from 'antd';
import EntradaTarjeta from './EntradaTarjeta';

const { Text } = Typography;

interface TarjetaDisponibilidadProps
{
	disponibilidadHoraria: DisponibilidadHoraria;
	onClick: (event: React.MouseEvent<HTMLDivElement>) => void;
	removerDisponibilidad: () => void;
}

function TarjetaDisponibilidad({ disponibilidadHoraria, removerDisponibilidad, onClick }: TarjetaDisponibilidadProps)
{
	const minsHoraDesde = convertirAMinutos(disponibilidadHoraria.horaDesde);
	const minsHoraHasta = convertirAMinutos(disponibilidadHoraria.horaHasta);
	const duracion = minsHoraHasta - minsHoraDesde;

	const posicionTop = (minsHoraDesde / INTERVALO_HORARIO) * LONGITUD_TIEMPO;
	const altura = (duracion / INTERVALO_HORARIO) * LONGITUD_TIEMPO;

	return (
		<div
			className='absolute left-1.5 right-1.5 bg-[#D31245] border border-[#b00e39] rounded shadow-md p-2 overflow-hidden flex flex-col justify-between pointer-events-auto transition-transform hover:scale-[1.01] group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
			style={{ top: `${posicionTop + 2}px`, height: `${altura - 4}px`, zIndex: 5 }}
			onClick={onClick}
			onKeyDown={e =>
			{
				if (e.key === 'Enter' || e.key === ' ')
				{
					e.preventDefault();
					onClick(e as any);
				}
			}}
			role='button'
			tabIndex={0}
			aria-label={`Disponibilidad desde ${disponibilidadHoraria.horaDesde} hasta ${disponibilidadHoraria.horaHasta}`}
		>
			<div className='flex justify-between items-start gap-1'>
				<Text strong ellipsis style={{ color: 'white', fontSize: '12px', width: '100%' }}>
					{disponibilidadHoraria.horaDesde} ({duracion >= 60 ? `${duracion / 60}h` : `${duracion}m`})
				</Text>
				<Popconfirm
					title='Eliminar Disponibilidad Horaria'
					description='¿Confirmas la acción de eliminar disponibilidad?'
					onConfirm={e =>
					{
						e?.stopPropagation();
						removerDisponibilidad();
					}}
					onCancel={e => e?.stopPropagation()}
					okText='Eliminar'
					cancelText='Cancelar'
					okButtonProps={{ danger: true, size: 'small' }}
					cancelButtonProps={{ size: 'small' }}
				>
					<Button
						type='text'
						size='small'
						icon={<DeleteOutlined />}
						onClick={e => e.stopPropagation()}
						className='opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-0 m-0 hover:bg-black/20 shrink-0'
						style={{ color: 'white', minWidth: '22px', height: '22px', border: 'none' }}
						title='Eliminar Disponibilidad Horaria'
					/>
				</Popconfirm>
			</div>

			<div className='flex flex-col flex-1 mt-1.5 overflow-hidden gap-1.5'>
				<EntradaTarjeta
					titulo={disponibilidadHoraria.sede.nombre}
					subTitulo={disponibilidadHoraria.sede.direccion}
					iconoSubtitulo={<EnvironmentOutlined className='mr-1' />}
				/>
				<EntradaTarjeta
					titulo={disponibilidadHoraria.servicio.nombre}
					subTitulo={disponibilidadHoraria.servicio.tipo}
					iconoSubtitulo={<AppstoreOutlined className='mr-1' />}
				/>
			</div>
		</div>
	);
}

export default TarjetaDisponibilidad;
