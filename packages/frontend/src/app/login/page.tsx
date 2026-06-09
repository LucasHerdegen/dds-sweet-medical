'use client';

import Button from '@/components/ui/Button';
import { useLogin } from '@/custom-hooks/useLogin';
import Link from 'next/link';

export default function LoginPage()
{
	const { error, errors, handleSubmit, loading, onSubmit, register } = useLogin();

	return (
		<div className='max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md'>
			<h1 className='text-2xl font-bold text-center mb-6'>Iniciar sesión</h1>

			<form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
				<div className='flex flex-col'>
					<label className='mb-1 text-gray-700'>Usuario</label>
					<input
						type='text'
						{...register('username')}
						className='bg-gray-100 p-2 border border-gray-300 rounded-md text-black'
					/>
					{errors.username && <span className='text-red-500 text-sm mt-1'>{errors.username.message}</span>}
				</div>

				<div className='flex flex-col'>
					<label className='mb-1 text-gray-700'>Contraseña</label>
					<input
						type='password'
						{...register('password')}
						className='bg-gray-100 p-2 border border-gray-300 rounded-md text-black'
					/>
					{errors.password && <span className='text-red-500 text-sm mt-1'>{errors.password.message}</span>}
				</div>

				{error && <div className='p-3 bg-red-100 text-red-700 rounded-md text-sm'>{error}</div>}

				<Button
					type='submit'
					text={loading ? 'Cargando...' : 'Ingresar'}
					disabled={loading}
					className='mt-2'
				/>

				<div className='text-center mt-4 text-sm text-gray-600'>
					¿No tienes una cuenta?{' '}
					<Link href='/register' className='text-swiss hover:underline font-semibold'>
						¡Regístrate!
					</Link>
				</div>
			</form>
		</div>
	);
}
