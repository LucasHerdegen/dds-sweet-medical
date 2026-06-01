'use client'

import { CarritoContext } from '@/context/carrito';
import { useContext } from 'react';

export const useCarrito = () =>
{
	const context = useContext(CarritoContext);

	if (context == undefined)
	{
		throw new Error('useCart debe ser usado dentro de CarritoProvider');
	}

	return context;
};
