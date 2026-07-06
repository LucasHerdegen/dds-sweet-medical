import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';

export const servicePostSchema = z.object({
	nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
	costoConsulta: z.number({ message: 'El costo es requerido y debe ser numérico' }).positive('El costo debe ser positivo'),
	duracionEnMins: z.number({ message: 'La duración es requerida y debe ser numérica' }).int(
		'La duración debe ser en minutos enteros'
	).positive('La duración debe ser positiva'),
	tipo: z.enum(['especialidad', 'practica'], { message: 'Seleccione un tipo de servicio' }),
	codigo: z.string().optional()
});

export type ServiceData = z.infer<typeof servicePostSchema>;

export const useServiceForm = (onAdd: (data: ServiceData) => Promise<{ success: boolean; reason?: string; }>) =>
{
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [successMsg, setSuccessMsg] = useState<string | null>(null);

	const { register, handleSubmit, formState: { errors }, reset, control } = useForm<ServiceData>({
		resolver: zodResolver(servicePostSchema)
	});

	const watchTipo = useWatch({
		control,
		name: 'tipo'
	});

	const onSubmit = async (data: ServiceData) =>
	{
		setLoading(true);
		setError(null);
		setSuccessMsg(null);

		const normalizedNombre = data.nombre
			.trim()
			.replace(/\s+/g, ' ')
			.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
			.split(' ')
			.map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
			.join(' ');

		const normalizedData = { ...data, nombre: normalizedNombre };
		if (normalizedData.codigo) {
			normalizedData.codigo = normalizedData.codigo.trim().toUpperCase();
		}

		const result = await onAdd(normalizedData);
		if (result.success)
		{
			setSuccessMsg('Servicio agregado exitosamente');
			reset();

			setTimeout(() => setSuccessMsg(null), 3000);
		} else
			setError(result.reason || 'Error al agregar');

		setLoading(false);
	};

	return {
		loading,
		error,
		successMsg,
		register,
		handleSubmit,
		errors,
		watchTipo,
		onSubmit
	};
};
