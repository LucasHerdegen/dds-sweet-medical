import { Button, ConfigProvider, Input, Modal, notification, Select, Space, Spin, Typography } from 'antd';
import IconoCalendario from './basicos/IconoCalendario';
const { Title, Text } = Typography;

function Cabecera()
{
	return (
		<div className='flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100'>
			<div className='flex items-center gap-3'>
				<IconoCalendario />
				<Title level={2} style={{ margin: 0, color: '#D31245' }}>Agenda Semanal</Title>
			</div>
		</div>
	);
}

export default Cabecera;
