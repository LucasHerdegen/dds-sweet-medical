import { medicosService } from '@/services/medicos.service';
import { obtenerSedes } from '@/services/sedes.service';
import { Sede } from '@/utils/types/Sede';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import z from 'zod';
import { useUser } from './useUser';

const especialidadSchema = z.object({
	nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
	costoConsulta: z.number().positive('El costo debe ser mayor a 0'),
	duracionEnMins: z.number().int().positive('La duración debe ser mayor a 0')
});

const practicaSchema = z.object({
	nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
	costoConsulta: z.number().positive('El costo debe ser mayor a 0'),
	duracionEnMins: z.number().int().positive('La duración debe ser mayor a 0'),
	codigo: z.string().min(1, 'El código es obligatorio')
});

const medicoRegistroSchema = z.object({
	username: z.string().min(3, 'El nombre de usuario debe tener al menos 3 caracteres'),
	password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
	nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
	matricula: z.string().min(3, 'La matrícula debe tener al menos 3 caracteres'),
	especialidades: z.array(especialidadSchema).min(0),
	practicas: z.array(practicaSchema).min(0),
	sedes: z.array(z.string()).min(1, 'Debe pertenecer al menos a una sede')
});

export type MedicoData = z.infer<typeof medicoRegistroSchema>;

export function useRegistroMedico()
{
	const [loading, setIsLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState<boolean>(false);
	const [sedesList, setSedesList] = useState<Sede[]>([]);
	const router = useRouter();
	const { user, isLoaded } = useUser();

	useEffect(() =>
	{
		if (isLoaded && user.logged)
			router.push('/dashboard');
	}, [isLoaded, user.logged, router]);

	useEffect(() => {
		const fetchSedes = async () => {
			try {
				const sedes = await obtenerSedes();
				setSedesList(sedes);
			} catch (error) {
				console.error('Error al obtener sedes:', error);
			}
		};
		fetchSedes();
	}, []);

	const {
		register,
		handleSubmit,
		control,
		formState: { errors },
		reset
	} = useForm<MedicoData>({
		resolver: zodResolver(medicoRegistroSchema),
		defaultValues: {
			especialidades: [],
			practicas: [],
			sedes: []
		}
	});

	const especialidadesArray = useFieldArray({
		control,
		name: 'especialidades'
	});

	const practicasArray = useFieldArray({
		control,
		name: 'practicas'
	});

	const onSubmit = async (data: MedicoData) =>
	{
		if (data.especialidades.length === 0 && data.practicas.length === 0) {
			setError('Debe agregar al menos una especialidad o una práctica');
			return;
		}

		setIsLoading(true);
		setError(null);
		setSuccess(false);

		try
		{
			const responseData = await medicosService.register(data);
			setSuccess(true);
			reset();
			console.log('Médico registrado exitosamente:', responseData);
			setTimeout(() =>
			{
				router.push('/login');
			}, 2500);
		} catch (err)
		{
			console.error(err);
			const backendMessage = (err as { response?: { data?: { message?: string; }; }; })?.response?.data?.message;
			setError(backendMessage ? `Error: ${backendMessage}` : 'Error al registrar el médico');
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
		especialidadesArray,
		practicasArray,
		sedesList
	};
}
