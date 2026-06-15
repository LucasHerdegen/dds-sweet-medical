'use client';

import { useState } from 'react';
import { ServiceData, useServiceForm } from '../../custom-hooks/useServiceForm';
import Button from '../ui/Button';
import InputField from '../ui/InputField';
import Popup from '../ui/Popup';
import SelectField from '../ui/SelectField';

interface ServiceFormProps
{
	onAdd: (data: ServiceData) => Promise<{ success: boolean; reason?: string; }>;
}

export default function ServiceForm({ onAdd }: ServiceFormProps)
{
	const [confirmData, setConfirmData] = useState<ServiceData | null>(null);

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

	const handleConfirmSubmit = () =>
	{
		if (confirmData)
		{
			onSubmit(confirmData);
			setConfirmData(null);
		}
	};

	return (
		<>
			<form
				onSubmit={handleSubmit(setConfirmData)}
				className='bg-white border border-gray-200 p-6 rounded-lg shadow-sm mb-6'
			>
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

			<Popup
				isOpen={!!confirmData}
				title='Confirmar servicio'
				description={`¿Deseas agregar el servicio "${confirmData?.nombre}"?`}
				icon={
					<div className='w-16 h-16 bg-swiss/20 rounded-full flex items-center justify-center text-swiss'>
						<svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M12 4v16m8-8H4' />
						</svg>
					</div>
				}
				buttons={[
					{
						text: 'Cancelar',
						onClick: () => setConfirmData(null),
						bgColor: 'bg-gray-300 hover:bg-gray-400',
						textColor: 'text-gray-800'
					},
					{ text: 'Confirmar', onClick: handleConfirmSubmit, bgColor: 'bg-swiss hover:bg-swiss/90' }
				]}
			/>
		</>
	);
}
