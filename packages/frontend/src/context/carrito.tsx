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
	actualizarCarrito: (turnosDisponibles: Turno[]) => void;
	isLoaded: boolean;
};

export const CarritoContext = createContext<CarritoContextType | undefined>(undefined);

interface Props
{
	children: ReactNode;
}

export function CarritoProvider({ children }: Props)
{
	const [carrito, setCarrito] = useState<Turno[]>([]);
	const [isLoaded, setIsLoaded] = useState(false);

	useEffect(() =>
	{
		const carritoStorage = localStorage.getItem('carrito');

		if (carritoStorage)
			// eslint-disable-next-line react-hooks/set-state-in-effect
			setCarrito(JSON.parse(carritoStorage));
			
		setIsLoaded(true);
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

	const actualizarCarrito = (turnosDisponibles: Turno[]) =>
	{
		const idsDisponibles = new Set(turnosDisponibles.map(t => t.id));

		setCarrito(prevCarrito =>
			prevCarrito.map(turno =>
				idsDisponibles.has(turno.id)
					? turno
					: { ...turno, estado: 'reservado' }
			)
		);

		setCarrito(prevCarrito =>
			prevCarrito.filter(
				turno => new Date(turno.fechaHora).getTime() >= Date.now()
			)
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
				turnoEstaAgregado,
				actualizarCarrito,
				isLoaded
			}}
		>
			{children}
		</CarritoContext.Provider>
	);
}
