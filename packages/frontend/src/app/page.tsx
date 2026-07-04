import Link from 'next/link';

export default function Home()
{
	return (
		<div className='flex flex-col'>
			<section className='flex flex-col items-center justify-center py-24 px-4 text-center'>
				<div className='max-w-4xl mx-auto space-y-6'>
					<h1 className='text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight'>
						Gestión Inteligente de <span className='text-swiss'>Turnos Médicos</span>
					</h1>
					<p className='text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed'>
						Conecta pacientes y profesionales de la salud. Gestiona turnos, consulta cartillas y valida
						coberturas en tiempo real con una plataforma 100% digital.
					</p>

					<div className='flex flex-col sm:flex-row items-center justify-center gap-4 pt-6'>
						<Link
							href='/paciente/buscar-turnos'
							className='w-full sm:w-auto px-8 py-3.5 bg-swiss hover:bg-swiss-dark text-white rounded-lg font-semibold text-lg transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5'
						>
							Soy Paciente (Buscar Turno)
						</Link>
						<Link
							href='/login'
							className='w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-lg font-semibold text-lg transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5'
						>
							Soy Profesional (Ingresar)
						</Link>
					</div>
				</div>
			</section>

			<section className='bg-white py-20 px-4 border-t border-slate-100 rounded-3xl shadow-sm mb-12'>
				<div className='max-w-7xl mx-auto'>
					<h2 className='text-3xl font-bold text-center text-slate-900 mb-12'>
						Una solución moderna para la salud
					</h2>
					<div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
						<div className='p-8 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow'>
							<div className='w-12 h-12 bg-swiss/10 text-swiss rounded-lg flex items-center justify-center mb-6'>
								<svg className='w-6 h-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2}
										d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
									/>
								</svg>
							</div>
							<h3 className='text-xl font-bold text-slate-900 mb-3'>Cartillas y Turnos</h3>
							<p className='text-slate-600 leading-relaxed'>
								Búsqueda rápida y confiable de profesionales según su obra social, especialidad o ubicación.
								Reserva en pocos clics.
							</p>
						</div>

						<div className='p-8 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow'>
							<div className='w-12 h-12 bg-swiss/10 text-swiss rounded-lg flex items-center justify-center mb-6'>
								<svg className='w-6 h-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2}
										d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
									/>
								</svg>
							</div>
							<h3 className='text-xl font-bold text-slate-900 mb-3'>Validación de Cobertura</h3>
							<p className='text-slate-600 leading-relaxed'>
								Cálculos automáticos del costo de atención basándose en el plan de tu obra social y las
								prestaciones cubiertas.
							</p>
						</div>

						<div className='p-8 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow'>
							<div className='w-12 h-12 bg-swiss/10 text-swiss rounded-lg flex items-center justify-center mb-6'>
								<svg className='w-6 h-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2}
										d='M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9'
									/>
								</svg>
							</div>
							<h3 className='text-xl font-bold text-slate-900 mb-3'>Notificaciones en Tiempo Real</h3>
							<p className='text-slate-600 leading-relaxed'>
								Mantente informado sobre solicitudes, confirmaciones, cancelaciones y recordatorios previos a
								tu atención médica.
							</p>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
