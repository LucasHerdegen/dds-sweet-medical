import { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Sobre nuestro trabajo | Sweet Medical',
	description: 'Conoce más sobre Sweet Medical y nuestro objetivo de digitalizar la salud.'
};

export default function AboutPage()
{
	return (
		<div className='min-h-screen bg-linear-to-b from-gray-50 to-gray-100 py-16'>
			<div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='text-center mb-16'>
					<h1 className='text-4xl font-extrabold text-gray-900 sm:text-5xl tracking-tight'>
						Sobre <span className='text-swiss'>Sweet Medical</span>
					</h1>
					<p className='mt-4 text-xl text-gray-500'>
						Digitalizando la salud para un acceso más ágil y moderno.
					</p>
				</div>

				<div className='bg-white rounded-2xl shadow-xl overflow-hidden'>
					<div className='p-8 sm:p-12 space-y-8 text-lg text-gray-600 leading-relaxed'>
						<p>
							Durante los últimos años, la digitalización de los servicios de salud ha cobrado un rol central
							en la mejora del acceso, la organización y la calidad de la atención médica. La posibilidad de
							gestionar turnos en línea, consultar cartillas médicas, recibir recordatorios automáticos y
							coordinar agendas de atención de manera eficiente se ha vuelto una necesidad tanto para pacientes
							como para profesionales de la salud.
						</p>
						<p>
							En este contexto, médicos y centros de atención requieren plataformas que les permitan
							administrar de forma ordenada sus horarios, disponibilidad, sedes de atención y los servicios que
							ofrecen, sin recurrir a procesos manuales o herramientas desconectadas entre sí. A su vez, los
							pacientes demandan soluciones simples e intuitivas para buscar profesionales según su obra
							social, especialidad o ubicación, y reservar turnos de manera rápida y confiable.
						</p>

						<div className='bg-swiss/5 p-6 sm:p-8 rounded-xl border border-swiss/20 my-8 shadow-inner'>
							<h3 className='text-2xl font-bold text-swiss mb-4'>Nuestra Solución</h3>
							<p className='mb-4'>
								Como respuesta a esta necesidad, nace{' '}
								<strong>Sweet Medical</strong>, una plataforma web orientada a la gestión integral de turnos
								médicos.
							</p>
							<ul className='space-y-3 list-none pl-2'>
								<li className='flex items-start'>
									<span className='text-swiss mr-3 mt-1'>✓</span>
									<span>
										Los profesionales pueden definir su disponibilidad y los servicios que brindan de
										manera dinámica.
									</span>
								</li>
								<li className='flex items-start'>
									<span className='text-swiss mr-3 mt-1'>✓</span>
									<span>
										Los pacientes pueden consultar la cartilla según su cobertura y solicitar turnos.
									</span>
								</li>
								<li className='flex items-start'>
									<span className='text-swiss mr-3 mt-1'>✓</span>
									<span>
										Se contemplan reglas de cobertura médica (total, parcial o sin cobertura) impactando
										en el costo final.
									</span>
								</li>
								<li className='flex items-start'>
									<span className='text-swiss mr-3 mt-1'>✓</span>
									<span>
										Sistema de notificaciones automáticas ante eventos clave (solicitudes,
										confirmaciones, recordatorios).
									</span>
								</li>
							</ul>
						</div>

						<p>
							Para llevar adelante este objetivo, diseñaremos e implementaremos Sweet Medical, una solución web
							moderna y escalable. El desarrollo del sistema se organizará en distintas iteraciones, cada una
							enfocada en un conjunto específico de funcionalidades clave, permitiendo evolucionar
							progresivamente la solución desde el modelo de dominio hasta su puesta en producción.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
