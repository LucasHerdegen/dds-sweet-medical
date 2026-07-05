'use client';

import { useRegistroPaciente } from '../../custom-hooks/useRegistroPaciente';
import Button from '../ui/Button';
import InputField from '../ui/InputField';
import SelectField from '../ui/SelectField';

export default function FormRegistroPaciente()
{
	const { register, handleSubmit, errors, loading, error, success, onSubmit, obrasSociales, planesDisponibles } = useRegistroPaciente();

	return (
		<div className='max-w-md mx-auto p-6 bg-white rounded-lg shadow-md'>
			<h2 className='text-2xl font-bold text-center mb-6 text-swiss'>Registro de Paciente</h2>

			{success && (
				<div className='p-3 mb-4 bg-green-100 text-green-700 rounded-md text-sm'>
					¡Registro exitoso! Por favor inicia sesión.
				</div>
			)}

			<form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
				<InputField
					label='Usuario'
					type='text'
					placeholder='Tu nombre de usuario'
					{...register('username')}
					error={errors.username?.message}
				/>

				<InputField
					label='Contraseña'
					type='password'
					placeholder='Mínimo 6 caracteres'
					{...register('password')}
					error={errors.password?.message}
				/>

				<InputField
					label='Nombre Completo'
					type='text'
					placeholder='Tu nombre completo'
					{...register('nombre')}
					error={errors.nombre?.message}
				/>

				<InputField
					label='DNI'
					type='text'
					placeholder='Tu número de DNI'
					{...register('dni')}
					error={errors.dni?.message}
				/>

				<SelectField
					label='Obra Social'
					{...register('obraSocial')}
					error={errors.obraSocial?.message}
					options={[
						{ value: '', label: 'Selecciona una obra social' },
						...obrasSociales.map(os => ({ value: os.id, label: os.nombre }))
					]}
				/>

				<SelectField
					label='Plan'
					{...register('plan')}
					error={errors.plan?.message}
					options={[
						{ value: '', label: planesDisponibles.length > 0 ? 'Selecciona un plan' : 'Primero seleccioná una obra social' },
						...planesDisponibles.map(p => ({ value: p.id, label: p.nombre }))
					]}
				/>

				{error && <div className='p-3 bg-red-100 text-red-700 rounded-md text-sm'>{error}</div>}

				<Button
					type='submit'
					text={loading ? 'Registrando...' : 'Registrarse'}
					disabled={loading}
					className='mt-2'
				/>
			</form>
		</div>
	);
}
