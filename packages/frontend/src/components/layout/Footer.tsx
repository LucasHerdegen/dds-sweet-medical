import Link from 'next/link';

export default function Footer()
{
	return (
		<footer className='w-full bg-swiss text-white py-10 mt-auto'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
					<div>
						<h2 className='text-2xl font-bold mb-4'>Sweet Medical</h2>
						<p className='text-sm text-gray-100 leading-relaxed opacity-90'>
							Plataforma integral de gestión de turnos médicos. Conectamos a pacientes y profesionales de la
							salud optimizando tiempos, validando coberturas médicas y organizando agendas para brindar un
							acceso a la salud más ágil y moderno.
						</p>
					</div>

					<div>
						<h3 className='text-lg font-semibold mb-4 border-b border-white/20 pb-2 inline-block'>
							Enlaces Rápidos
						</h3>
						<ul className='space-y-2 text-sm'>
							<li>
								<Link href='/' className='hover:underline opacity-90 hover:opacity-100 transition-opacity'>
									Inicio
								</Link>
							</li>
							<li>
								<Link
									href='/about'
									className='hover:underline opacity-90 hover:opacity-100 transition-opacity'
								>
									Sobre nuestro trabajo
								</Link>
							</li>
							<li>
								<Link
									href='/busqueda-turnos'
									className='hover:underline opacity-90 hover:opacity-100 transition-opacity'
								>
									Cartilla Médica y Turnos
								</Link>
							</li>
							<li>
								<Link
									href='/login'
									className='hover:underline opacity-90 hover:opacity-100 transition-opacity'
								>
									Acceso al Sistema
								</Link>
							</li>
						</ul>
					</div>

					<div>
						<h3 className='text-lg font-semibold mb-4 border-b border-white/20 pb-2 inline-block'>
							Atención al Usuario
						</h3>
						<ul className='space-y-2 text-sm opacity-90'>
							<li>Email: contacto@sweetmedical.com</li>
							<li>Teléfono: 0800-123-SWEET</li>
							<li>Horario de atención soporte técnico: Lunes a Viernes, 9 a 18 hs.</li>
						</ul>
					</div>
				</div>

				<div className='mt-10 pt-6 border-t border-white/20 text-center text-sm opacity-80'>
					<p>
						&copy; {new Date().getFullYear()}{' '}
						Sweet Medical. Digitalizando la salud. Todos los derechos reservados.
					</p>
				</div>
			</div>
		</footer>
	);
}
