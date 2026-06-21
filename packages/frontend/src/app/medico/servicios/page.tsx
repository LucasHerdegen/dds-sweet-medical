'use client';

import ServiceForm from '@/components/forms/ServiceForm';
import ServiceCard from '@/components/ui/ServiceCard';
import { useServiciosMedico } from '@/custom-hooks/useServiciosMedico';
import { ConfigProvider, Spin } from 'antd';

export default function ServiciosPage()
{
	const { medico, loading, error, isUserLoaded, addService, deleteService } = useServiciosMedico();

	if (error)
		return (
			<div className='p-6 max-w-4xl mx-auto'>
				<div className='p-4 bg-red-100 text-red-700 rounded-lg'>
					Error al cargar: {error}
				</div>
			</div>
		);

	return (
		<ConfigProvider theme={{ token: { colorPrimary: '#D31245', borderRadius: 8, fontFamily: 'inherit' } }}>
			<Spin spinning={!isUserLoaded || loading} description='Cargando servicios...' size='large'>
				<div className='max-w-6xl mx-auto flex flex-col gap-6 py-6 px-4'>
					<div>
						<h1 className='text-3xl font-bold text-gray-800 mb-2'>Gestión de Servicios</h1>
						<p className='text-gray-500'>
							Agrega y administra tus especialidades y prácticas. Las mismas estarán disponibles para que los pacientes
							puedan solicitar turnos.
						</p>
					</div>

					<ServiceForm onAdd={addService} />

					<div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
						<div className='bg-gray-50 p-6 rounded-lg border border-gray-200'>
							<h2 className='text-2xl font-bold mb-4 text-gray-800 border-b border-gray-300 pb-2'>
								Especialidades
							</h2>
							{medico?.especialidades && medico.especialidades.length > 0
								? (
									<div className='flex flex-col gap-4'>
										{medico.especialidades.map(esp => (
											<ServiceCard
												key={esp.id}
												id={esp.id}
												nombre={esp.nombre}
												costoConsulta={esp.costoConsulta}
												duracionEnMins={esp.duracionEnMins}
												tipo='especialidad'
												onDelete={deleteService}
											/>
										))}
									</div>
								)
								: (
									<p className='text-gray-500 italic text-center py-8 bg-white rounded-md border border-dashed border-gray-300'>
										No hay especialidades registradas.
									</p>
								)}
						</div>

						<div className='bg-gray-50 p-6 rounded-lg border border-gray-200'>
							<h2 className='text-2xl font-bold mb-4 text-gray-800 border-b border-gray-300 pb-2'>
								Prácticas
							</h2>
							{medico?.practicas && medico.practicas.length > 0
								? (
									<div className='flex flex-col gap-4'>
										{medico.practicas.map(prac => (
											<ServiceCard
												key={prac.id}
												id={prac.id}
												nombre={prac.nombre}
												costoConsulta={prac.costoConsulta}
												duracionEnMins={prac.duracionEnMins}
												codigo={prac.codigo}
												tipo='practica'
												onDelete={deleteService}
											/>
										))}
									</div>
								)
								: (
									<p className='text-gray-500 italic text-center py-8 bg-white rounded-md border border-dashed border-gray-300'>
										No hay prácticas registradas.
									</p>
								)}
						</div>
					</div>
				</div>
			</Spin>
		</ConfigProvider>
	);
}
