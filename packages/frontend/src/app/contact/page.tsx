'use client';

import Button from '@/components/ui/Button';
import Popup from '@/components/ui/Popup';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ContactPage()
{
	const [submitted, setSubmitted] = useState(false);
	const router = useRouter();

	const handleSubmit = (e: React.FormEvent) =>
	{
		e.preventDefault();
		setSubmitted(true);
		setTimeout(() => {
			router.push('/');
		}, 3000);
	};

	return (
		<div className='min-h-screen bg-linear-to-b from-gray-50 to-gray-100 py-16'>
			<div className='max-w-3xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='text-center mb-12'>
					<h1 className='text-4xl font-extrabold text-gray-900 sm:text-5xl tracking-tight'>
						Contáctanos
					</h1>
					<p className='mt-4 text-xl text-gray-500'>
						¿Tienes alguna duda o sugerencia? Estamos aquí para ayudarte.
					</p>
				</div>

				<div className='bg-white rounded-2xl shadow-xl overflow-hidden p-8 sm:p-12'>
					<form className='space-y-6' onSubmit={handleSubmit}>
						<div className='grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8'>
							<div>
								<label htmlFor='first-name' className='block text-sm font-medium text-gray-700'>
									Nombre
								</label>
								<div className='mt-1'>
									<input
										type='text'
										name='first-name'
										id='first-name'
										autoComplete='given-name'
										required
										className='py-3 px-4 block w-full shadow-xs focus:ring-2 focus:ring-swiss focus:border-swiss border-gray-300 rounded-md bg-gray-50 text-gray-900 border outline-none transition-all'
										placeholder='Tu nombre'
									/>
								</div>
							</div>
							<div>
								<label htmlFor='last-name' className='block text-sm font-medium text-gray-700'>
									Apellido
								</label>
								<div className='mt-1'>
									<input
										type='text'
										name='last-name'
										id='last-name'
										autoComplete='family-name'
										required
										className='py-3 px-4 block w-full shadow-xs focus:ring-2 focus:ring-swiss focus:border-swiss border-gray-300 rounded-md bg-gray-50 text-gray-900 border outline-none transition-all'
										placeholder='Tu apellido'
									/>
								</div>
							</div>
						</div>

						<div>
							<label htmlFor='email' className='block text-sm font-medium text-gray-700'>
								Correo electrónico
							</label>
							<div className='mt-1'>
								<input
									id='email'
									name='email'
									type='email'
									autoComplete='email'
									required
									className='py-3 px-4 block w-full shadow-xs focus:ring-2 focus:ring-swiss focus:border-swiss border-gray-300 rounded-md bg-gray-50 text-gray-900 border outline-none transition-all'
									placeholder='ejemplo@correo.com'
								/>
							</div>
						</div>

						<div>
							<label htmlFor='message' className='block text-sm font-medium text-gray-700'>
								Mensaje
							</label>
							<div className='mt-1'>
								<textarea
									id='message'
									name='message'
									rows={5}
									required
									className='py-3 px-4 block w-full shadow-xs focus:ring-2 focus:ring-swiss focus:border-swiss border-gray-300 rounded-md bg-gray-50 text-gray-900 border outline-none transition-all resize-none'
									placeholder='¿En qué te podemos ayudar?'
								/>
							</div>
						</div>

						<div className='pt-4'>
							<Button type='submit' text='Enviar Mensaje' className='w-full py-4 text-lg shadow-md' />
						</div>
					</form>

					<div className='mt-12 pt-8 border-t border-gray-200'>
						<h3 className='text-lg font-medium text-gray-900 mb-6 text-center'>Otros medios de contacto</h3>
						<div className='grid grid-cols-1 sm:grid-cols-3 gap-6 text-center text-gray-600'>
							<div className='p-4 rounded-lg bg-gray-50'>
								<span className='font-semibold block text-gray-800 mb-1 text-lg'>✉️ Email</span>
								contacto@sweetmedical.com
							</div>
							<div className='p-4 rounded-lg bg-gray-50'>
								<span className='font-semibold block text-gray-800 mb-1 text-lg'>📞 Teléfono</span>
								0800-123-SWEET
							</div>
							<div className='p-4 rounded-lg bg-gray-50'>
								<span className='font-semibold block text-gray-800 mb-1 text-lg'>🕒 Horario</span>
								Lun a Vie, 9 a 18 hs
							</div>
						</div>
					</div>
				</div>
			</div>

			<Popup
				isOpen={submitted}
				title='¡Mensaje Enviado!'
				description='Nos pondremos en contacto contigo a la brevedad. Redirigiendo al inicio...'
				icon={
					<div className='w-16 h-16 bg-green-100 rounded-full flex items-center justify-center'>
						<svg className='w-8 h-8 text-green-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth='3' d='M5 13l4 4L19 7'></path>
						</svg>
					</div>
				}
				buttons={[]}
			/>
		</div>
	);
}
