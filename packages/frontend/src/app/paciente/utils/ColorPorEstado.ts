import { Estado } from '@/app/types/Turno';

export const colorPorEstado: Record<Estado, { punto: string; texto: string; }> = {
	CONFIRMADO: { punto: 'bg-green-500', texto: 'text-green-600' },
	CANCELADO: { punto: 'bg-red-500', texto: 'text-red-600' },
	RESERVADO: { punto: 'bg-blue-500', texto: 'text-blue-600' },
	DISPONIBLE: { punto: 'bg-gray-500', texto: 'text-gray-600' },
	REALIZADO: { punto: 'bg-purple-500', texto: 'text-purple-600' }
};
