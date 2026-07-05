import { obrasSocialesService, ObraSocialOption } from '@/services/obrasSociales.service';
import { pacientesService } from '@/services/pacientes.service';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { useUser } from './useUser';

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
	const [obrasSociales, setObrasSociales] = useState<ObraSocialOption[]>([]);
	const [planesDisponibles, setPlanesDisponibles] = useState<{ id: string; nombre: string; }[]>([]);
	const router = useRouter();
	const { user, isLoaded } = useUser();

	useEffect(() =>
	{
		if (isLoaded && user.logged)
			router.push('/dashboard');
	}, [isLoaded, user.logged, router]);

	useEffect(() =>
	{
		obrasSocialesService.getAll()
			.then(data => setObrasSociales(data))
			.catch(err => console.error('Error cargando obras sociales:', err));
	}, []);

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
		setValue,
		watch
	} = useForm<PacienteData>({
		resolver: zodResolver(pacienteRegistroSchema)
	});

	const obraSocialSeleccionada = watch('obraSocial');

	useEffect(() =>
	{
		if (!obraSocialSeleccionada)
		{
			setPlanesDisponibles([]);
			return;
		}
		const obraSocial = obrasSociales.find(os => os.id === obraSocialSeleccionada);
		setPlanesDisponibles(obraSocial?.planes || []);
		setValue('plan', '');
	}, [obraSocialSeleccionada, obrasSociales, setValue]);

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
			setTimeout(() =>
			{
				router.push('/login');
			}, 2500);
		} catch (err)
		{
			console.error(err);
			const backendMessage = (err as { response?: { data?: { message?: string; }; }; })?.response?.data?.message;
			setError(backendMessage ? `Error: ${backendMessage}` : 'Error al registrar el paciente');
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
		onSubmit,
		obrasSociales,
		planesDisponibles
	};
}
