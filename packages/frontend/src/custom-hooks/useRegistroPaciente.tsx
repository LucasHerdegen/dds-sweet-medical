import { pacientesService } from '@/services/pacientes.service';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import z from 'zod';

const pacienteRegistroSchema = z.object({
	username: z.string().min(3, 'El nombre de usuario debe tener al menos 3 caracteres'),
	password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
	nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
	dni: z.string().min(7, 'El DNI debe tener al menos 7 caracteres'),
	obraSocial: z.string().min(1, 'Debe seleccionar una obra social'),
	plan: z.string().min(1, 'Debe seleccionar un plan')
});

export type PacienteData = z.infer<typeof pacienteRegistroSchema>;

export function useRegistroPaciente()
{
	const [loading, setIsLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState<boolean>(false);

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset
	} = useForm<PacienteData>({
		resolver: zodResolver(pacienteRegistroSchema)
	});

	const onSubmit = async (data: PacienteData) =>
	{
		setIsLoading(true);
		setError(null);
		setSuccess(false);

		try
		{
			const responseData = await pacientesService.register(data);
			setSuccess(true);
			reset();
			console.log('Paciente registrado exitosamente:', responseData);
		} catch (err)
		{
			console.error(err);
			const backendReason = (err as { response?: { data?: { reason?: string } } })?.response?.data?.reason;
			setError(backendReason ? `Error: ${backendReason}` : 'Error al registrar el paciente');
		} finally
		{
			setIsLoading(false);
		}
	};

	return {
		register,
		handleSubmit,
		errors,
		loading,
		error,
		success,
		onSubmit
	};
}
