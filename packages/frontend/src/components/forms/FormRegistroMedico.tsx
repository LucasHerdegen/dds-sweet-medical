'use client';

import { useRegistroMedico } from '../../custom-hooks/useRegistroMedico';
import Button from '../ui/Button';
import CheckboxField from '../ui/CheckboxField';
import InputField from '../ui/InputField';

export default function FormRegistroMedico()
{
	const {
		register,
		handleSubmit,
		errors,
		loading,
		error,
		success,
		onSubmit,
		especialidadesArray,
		practicasArray
	} = useRegistroMedico();

	const {
		fields: especialidadesFields,
		append: appendEspecialidad,
		remove: removeEspecialidad
	} = especialidadesArray;

	const {
		fields: practicasFields,
		append: appendPractica,
		remove: removePractica
	} = practicasArray;

	return (
		<div className='max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md'>
			<h2 className='text-2xl font-bold text-center mb-6 text-swiss'>Registro de Médico</h2>
			{success && (
				<div className='p-3 mb-4 bg-green-100 text-green-700 rounded-md text-sm'>
					¡Registro exitoso! Por favor inicia sesión.
				</div>
			)}

			<form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
				<fieldset className='border p-4 rounded-lg flex flex-col gap-4'>
					<legend className='text-lg font-semibold mb-4'>Datos Básicos</legend>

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
						label='Matrícula'
						type='text'
						placeholder='Tu número de matrícula'
						{...register('matricula')}
						error={errors.matricula?.message}
					/>
				</fieldset>

				<fieldset className='border p-4 rounded-lg'>
					<legend className='text-lg font-semibold mb-4'>Especialidades (Opcional)</legend>

					{especialidadesFields.map((field, index) => (
						<div key={field.id} className='mb-4 p-3 bg-gray-50 rounded-md'>
							<InputField
								label='Nombre'
								type='text'
								placeholder='Ej: Cardiología'
								{...register(`especialidades.${index}.nombre`)}
								error={errors.especialidades?.[index]?.nombre?.message}
							/>

							<div className='flex gap-4 mt-3'>
								<InputField
									className='flex-1'
									label='Costo Consulta ($)'
									type='number'
									step='0.01'
									placeholder='0.00'
									{...register(`especialidades.${index}.costoConsulta`, { valueAsNumber: true })}
									error={errors.especialidades?.[index]?.costoConsulta?.message}
								/>

								<InputField
									className='flex-1'
									label='Duración (min)'
									type='number'
									placeholder='30'
									{...register(`especialidades.${index}.duracionEnMins`, { valueAsNumber: true })}
									error={errors.especialidades?.[index]?.duracionEnMins?.message}
								/>
							</div>

							<Button
								text='Eliminar'
								onClick={() =>
									removeEspecialidad(index)}
								className='bg-red-500! hover:bg-red-600! text-sm py-1 px-3 mt-3 w-fit'
							/>
						</div>
					))}

					<Button
						text='+ Agregar Especialidad'
						onClick={() => appendEspecialidad({ nombre: '', costoConsulta: 0, duracionEnMins: 0 })}
						className='text-sm py-2 px-4 w-fit'
					/>
				</fieldset>

				<fieldset className='border p-4 rounded-lg'>
					<legend className='text-lg font-semibold mb-4'>Prácticas (Opcional)</legend>

					{practicasFields.map((field, index) => (
						<div key={field.id} className='mb-4 p-3 bg-gray-50 rounded-md'>
							<InputField
								label='Nombre'
								type='text'
								placeholder='Ej: Radiografía'
								{...register(`practicas.${index}.nombre`)}
								error={errors.practicas?.[index]?.nombre?.message}
							/>

							<div className='flex gap-4 mt-3'>
								<InputField
									className='flex-1'
									label='Código'
									type='text'
									placeholder='Código de la práctica'
									{...register(`practicas.${index}.codigo`)}
									error={errors.practicas?.[index]?.codigo?.message}
								/>
							</div>

							<div className='flex gap-4 mt-3'>
								<InputField
									className='flex-1'
									label='Costo Consulta ($)'
									type='number'
									step='0.01'
									placeholder='0.00'
									{...register(`practicas.${index}.costoConsulta`, { valueAsNumber: true })}
									error={errors.practicas?.[index]?.costoConsulta?.message}
								/>

								<InputField
									className='flex-1'
									label='Duración (min)'
									type='number'
									placeholder='30'
									{...register(`practicas.${index}.duracionEnMins`, { valueAsNumber: true })}
									error={errors.practicas?.[index]?.duracionEnMins?.message}
								/>
							</div>

							<Button
								text='Eliminar'
								onClick={() => removePractica(index)}
								className='bg-red-500! hover:bg-red-600! text-sm py-1 px-3 mt-3 w-fit'
							/>
						</div>
					))}

					<Button
						text='+ Agregar Práctica'
						onClick={() => appendPractica({ nombre: '', costoConsulta: 0, duracionEnMins: 0, codigo: '' })}
						className='text-sm py-2 px-4 w-fit mt-4'
					/>
				</fieldset>

				<fieldset className='border p-4 rounded-lg'>
					<legend className='text-lg font-semibold mb-4'>Sedes (Mínimo 1)</legend>

					<div className='flex flex-col'>
						<label className='mb-2 text-gray-700'>Selecciona tus sedes</label>
						<div className='space-y-2'>
							<CheckboxField value='sede1' {...register('sedes')} label='Sede Principal' />
							<CheckboxField value='sede2' {...register('sedes')} label='Sede Secundaria' />
							<CheckboxField value='sede3' {...register('sedes')} label='Sede Tercera' />
						</div>
						{errors.sedes && <span className='text-red-500 text-sm mt-2'>{errors.sedes.message}</span>}
					</div>
				</fieldset>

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
