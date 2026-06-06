'use client';

import FormRegistroMedico from '@/components/forms/FormRegistroMedico';
import FormRegistroPaciente from '@/components/forms/FormRegistroPaciente';
import { Rol } from '@/utils/User';
import Link from 'next/link';
import { useState } from 'react';

export default function RegisterPage()
{
	const [tipoUsuario, setTipoUsuario] = useState<Rol>('PACIENTE');

	return (
		<div className='min-h-screen bg-linear-to-b from-gray-50 to-gray-100 py-12'>
			<div className='max-w-2xl mx-auto px-4'>
				<div className='flex justify-center gap-4 mb-12'>
					<button
						onClick={() => setTipoUsuario('PACIENTE')}
						className={`px-8 py-3 rounded-lg font-semibold text-lg transition-all ${
							tipoUsuario === 'PACIENTE'
								? 'bg-swiss text-white shadow-lg'
								: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
						}`}
					>
						Soy Paciente
					</button>
					<button
						onClick={() => setTipoUsuario('MEDICO')}
						className={`px-8 py-3 rounded-lg font-semibold text-lg transition-all ${
							tipoUsuario === 'MEDICO'
								? 'bg-swiss text-white shadow-lg'
								: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
						}`}
					>
						Soy Médico
					</button>
				</div>

				<div className='transition-opacity duration-300'>
					{tipoUsuario === 'PACIENTE' ? <FormRegistroPaciente /> : <FormRegistroMedico />}
				</div>

				<div className='text-center mt-4 text-sm text-gray-600'>
					¿Ya tenes cuenta?{' '}
					<Link href='/login' className='text-swiss hover:underline font-semibold'>
						¡Inicia sesion!
					</Link>
				</div>
			</div>
		</div>
	);
}
