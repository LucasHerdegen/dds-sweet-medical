import { apiClient } from '@/utils/apiClient';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import z from 'zod';
import Button from '../ui/Button';

export const pacienteRegistroSchema = z.object({
	username: z.string().min(3, 'El nombre de usuario debe tener al menos 3 caracteres'),
	password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
	nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
	dni: z.string().min(7, 'El DNI debe tener al menos 7 caracteres'),
	obraSocial: z.string().min(1, 'Debe seleccionar una obra social'),
	plan: z.string().min(1, 'Debe seleccionar un plan')
});

type PacienteData = z.infer<typeof pacienteRegistroSchema>;

export default function PacienteForms()
{
	const [loading, setIsLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);

	const { register, handleSubmit, formState: { errors } } = useForm<PacienteData>({
		resolver: zodResolver(pacienteRegistroSchema)
	});

	const onSubmit = async (data: PacienteData) =>
	{
		setIsLoading(true);
		setError(null);

		try
		{
			const response = await apiClient.post('/pacientes/registro', data);

			// const decodedToken = jwtDecode<LoginResponse>(token);
			// login(decodedToken.rol, data.username, decodedToken.id);

			// router.push('/dashboard');
		} catch (err)
		{
			console.error(err);
			setError('Usuario o contraseña incorrectos');
		} finally
		{
			setIsLoading(false);
		}
	};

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
			</form>
		</div>
	);
}
