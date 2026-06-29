import { Estado } from '@/utils/types/Turno';

export const colorPorEstado: Record<Estado, { punto: string; texto: string; }> = {
	confirmado: { punto: 'bg-green-500', texto: 'text-green-600' },
	cancelado: { punto: 'bg-red-500', texto: 'text-red-600' },
	reservado: { punto: 'bg-blue-500', texto: 'text-blue-600' },
	disponible: { punto: 'bg-gray-500', texto: 'text-gray-600' },
	realizado: { punto: 'bg-purple-500', texto: 'text-purple-600' },
	pendiente: { punto: 'bg-amber-500', texto: 'text-amber-600'}
};
