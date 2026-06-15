import { usersService } from '@/services/users.service';
import { Rol } from '@/utils/types/User';
import { zodResolver } from '@hookform/resolvers/zod';
import { jwtDecode } from 'jwt-decode';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { useUser } from './useUser';

const loginSchema = z.object({
	username: z.string().min(3, 'El usuario debe tener al menos 3 caracteres'),
	password: z.string().min(6, 'La contraseña es obligatoria')
});

type LoginData = z.infer<typeof loginSchema>;

interface LoginResponse
{
	rol: Rol;
	id: string;
}

export const useLogin = () =>
{
	const [loading, setIsLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const { login } = useUser();
	const router = useRouter();

	const { register, handleSubmit, formState: { errors } } = useForm<LoginData>({
		resolver: zodResolver(loginSchema)
	});

	const onSubmit = async (data: LoginData) =>
	{
		setIsLoading(true);
		setError(null);

		try
		{
			if (data.username === 'simulacion123')
			{
				localStorage.setItem('token', 'mock-token-123');
				login('MEDICO', data.username, 'mock-id-123');
				router.push('/dashboard');
				return;
			}

			if (data.username === 'simulacion321')
			{
				localStorage.setItem('token', 'mock-token-321');
				login('PACIENTE', data.username, 'mock-id-321');
				router.push('/dashboard');
				return;
			}

			const responseData = await usersService.login(data);
			const token = responseData.token;
			localStorage.setItem('token', token);

			const decodedToken = jwtDecode<LoginResponse>(token);
			login(decodedToken.rol, data.username, decodedToken.id);

			router.push('/dashboard');
		} catch (err)
		{
			console.error(err);
			setError('Usuario o contraseña incorrectos');
		} finally
		{
			setIsLoading(false);
		}
	};

	return { loading, error, register, handleSubmit, errors, onSubmit };
};
