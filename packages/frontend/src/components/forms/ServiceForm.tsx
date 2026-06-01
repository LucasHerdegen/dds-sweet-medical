'use client';

import { ServiceData, useServiceForm } from '../../custom-hooks/useServiceForm';
import Button from '../ui/Button';
import InputField from '../ui/InputField';
import SelectField from '../ui/SelectField';

interface ServiceFormProps
{
	onAdd: (data: ServiceData) => Promise<{ success: boolean; reason?: string; }>;
}

export default function ServiceForm({ onAdd }: ServiceFormProps)
{
	const {
		loading,
		error,
		successMsg,
		register,
		handleSubmit,
		errors,
		watchTipo,
		onSubmit
	} = useServiceForm(onAdd);

	return (
		<form onSubmit={handleSubmit(onSubmit)} className='bg-white border border-gray-200 p-6 rounded-lg shadow-sm mb-6'>
			<h3 className='text-xl font-bold mb-5 text-swiss'>Agregar Nuevo Servicio</h3>

			<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4'>
				<SelectField
					label='Tipo de Servicio'
					options={[
						{ value: '', label: 'Seleccionar...' },
						{ value: 'especialidad', label: 'Especialidad' },
						{ value: 'practica', label: 'Práctica' }
					]}
					{...register('tipo')}
					error={errors.tipo?.message}
				/>

				<InputField
					label='Nombre'
					type='text'
					placeholder='Ej: Cardiología'
					{...register('nombre')}
					error={errors.nombre?.message}
				/>

				{watchTipo === 'practica' && (
					<InputField
						label='Código de Práctica'
						type='text'
						placeholder='Ej: 42.01.01'
						{...register('codigo')}
						error={errors.codigo?.message}
					/>
				)}

				<InputField
					label='Costo Consulta ($)'
					type='number'
					step='0.01'
					placeholder='0.00'
					{...register('costoConsulta', { valueAsNumber: true })}
					error={errors.costoConsulta?.message}
				/>

				<InputField
					label='Duración (minutos)'
					type='number'
					placeholder='30'
					{...register('duracionEnMins', { valueAsNumber: true })}
					error={errors.duracionEnMins?.message}
				/>
			</div>

			{error && (
				<div className='mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm border border-red-200'>{error}</div>
			)}
			{successMsg && (
				<div className='mb-4 p-3 bg-green-100 text-green-700 rounded-md text-sm border border-green-200'>
					{successMsg}
				</div>
			)}

			<div className='flex justify-end'>
				<Button
					type='submit'
					text={loading ? 'Guardando...' : 'Guardar Servicio'}
					disabled={loading}
					className='w-full sm:w-auto px-8'
				/>
			</div>
		</form>
	);
}
