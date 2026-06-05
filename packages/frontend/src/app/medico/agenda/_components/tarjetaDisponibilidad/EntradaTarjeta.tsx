import { Button, Popconfirm, Typography } from 'antd';
import { ReactNode } from 'react';
const { Text } = Typography;

interface EntradaTarjetaProps
{
	titulo: string;
	subTitulo: string;
	iconoSubtitulo: ReactNode;
}

function EntradaTarjeta({ titulo, subTitulo, iconoSubtitulo }: EntradaTarjetaProps)
{
	return (
		<div className='flex flex-col' style={{ lineHeight: '1.2' }}>
			<Text strong ellipsis style={{ color: 'white', fontSize: '11px', width: '100%' }}>
				{iconoSubtitulo}
				{titulo}
			</Text>
			<Text
				ellipsis
				style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '9.5px', width: '100%', paddingLeft: '16px' }}
			>
				{subTitulo}
			</Text>
		</div>
	);
}

export default EntradaTarjeta;
