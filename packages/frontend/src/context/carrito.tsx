'use client';
import { Turno } from '@/utils/types/Turno';
import { createContext, ReactNode, useEffect, useState } from 'react';

type CarritoContextType = {
	carrito: Turno[];
	addToCarrito: (turno: Turno) => void;
	replaceTurnoCarrito: (turno: Turno) => void;
	removeFromCarrito: (id: string) => void;
	cleanCarrito: () => void;
	totalCarrito: () => number;
	cantidadTurnos: () => number;
	turnosDisponibles: () => Turno[];
	turnoEstaAgregado: (turno: Turno) => boolean;
};

export const CarritoContext = createContext<CarritoContextType | undefined>(undefined);

interface Props
{
	children: ReactNode;
}

export function CarritoProvider({ children }: Props)
{
	const [carrito, setCarrito] = useState<Turno[]>([]);

	useEffect(() =>
	{
		const carritoStorage = localStorage.getItem('carrito');

		if (carritoStorage)
			setCarrito(JSON.parse(carritoStorage));
	}, []);

	useEffect(() =>
	{
		localStorage.setItem('carrito', JSON.stringify(carrito));
	}, [carrito]);

	const addToCarrito = (turno: Turno) =>
	{
		if (!turnoEstaAgregado(turno))
		{
			setCarrito(prevCarrito => [...prevCarrito, turno]);
		}
	};

	const replaceTurnoCarrito = (turno: Turno) =>
	{
		setCarrito(prevCarrito =>
			prevCarrito.map(t =>
			{
				if (turno.id == t.id) t = turno;
				return t;
			})
		);
	};

	const removeFromCarrito = (id: string) =>
	{
		setCarrito(prevCarrito => prevCarrito.filter(turno => turno.id != id));
	};

	const cleanCarrito = () =>
	{
		setCarrito([]);
	};

	const totalCarrito = () =>
	{
		return turnosDisponibles().reduce((suma, turno) => suma + turno.costo, 0);
	};

	const cantidadTurnos = () =>
	{
		return carrito.length;
	};

	const turnosDisponibles = () =>
	{
		return carrito.filter(t => t.estado.toLowerCase() == 'disponible');
	};

	const turnoEstaAgregado = (turno: Turno) =>
	{
		return carrito.some(t => t.id === turno.id);
	};

	return (
		<CarritoContext.Provider
			value={{
				carrito,
				addToCarrito,
				replaceTurnoCarrito,
				removeFromCarrito,
				cleanCarrito,
				totalCarrito,
				cantidadTurnos,
				turnosDisponibles,
				turnoEstaAgregado
			}}
		>
			{children}
		</CarritoContext.Provider>
	);
}
