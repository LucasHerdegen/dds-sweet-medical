'use client';

import { CriterioOption, getCriterios } from '@/services/turnos.service';
import { useEffect, useRef, useState } from 'react';
import { useUser } from '@/custom-hooks/useUser';

interface Props
{
	onSearch: (criterioId: string) => void;
	loading?: boolean;
}

export default function SearchBar({ onSearch, loading = false }: Props)
{
	const [tipo, setTipo] = useState<string>('');
	const { user } = useUser();
	const PACIENTE_ID = user?.rolId || '';

	const [opciones, setOpciones] = useState<CriterioOption[]>([]);
	const [isLoadingOpciones, setIsLoadingOpciones] = useState(false);
	const [searchTerm, setSearchTerm] = useState('');
	const [isOpen, setIsOpen] = useState(false);
	const [selectedOption, setSelectedOption] = useState<CriterioOption | null>(null);

	const dropdownRef = useRef<HTMLDivElement>(null);

	useEffect(() =>
	{
		const handleClickOutside = (event: MouseEvent) =>
		{
			if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node))
			{
				setIsOpen(false);
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	useEffect(() =>
	{
		if (!tipo)
		{
			setOpciones([]);
			return;
		}

		const fetchOpciones = async () =>
		{
			setIsLoadingOpciones(true);
			try
			{
				const data = await getCriterios(tipo, PACIENTE_ID);
				setOpciones(data);
			} catch (error)
			{
				console.error('Error al obtener criterios:', error);
			} finally
			{
				setIsLoadingOpciones(false);
			}
		};

		fetchOpciones();
		setSearchTerm('');
		setSelectedOption(null);
	}, [tipo]);

	const opcionesFiltradas = opciones.filter(op => op.nombre.toLowerCase().includes(searchTerm.toLowerCase()));

	const handleSubmit = (e: React.FormEvent) =>
	{
		e.preventDefault();
		if (selectedOption)
		{
			onSearch(selectedOption._id);
		}
	};

	return (
		<form onSubmit={handleSubmit} className='flex flex-col sm:flex-row gap-3 w-full' role='search'>
			<div className='sm:w-1/3'>
				<select
					value={tipo}
					onChange={e => setTipo(e.target.value)}
					disabled={loading}
					className='w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-swiss/40 focus:border-swiss disabled:opacity-60 transition-all cursor-pointer appearance-none'
				>
					<option value='' disabled>Seleccioná qué buscar...</option>
					<option value='medico'>Médico</option>
					<option value='sede'>Sede</option>
					<option value='especialidad'>Especialidad / Práctica</option>
				</select>
			</div>

			<div className='relative flex-1' ref={dropdownRef}>
				<input
					type='text'
					value={searchTerm}
					onChange={e =>
					{
						setSearchTerm(e.target.value);
						setIsOpen(true);
						setSelectedOption(null);
					}}
					onClick={() => setIsOpen(true)}
					placeholder={!tipo
						? 'Primero seleccioná una categoría...'
						: isLoadingOpciones
						? 'Cargando opciones...'
						: 'Buscá o seleccioná una opción...'}
					disabled={loading || !tipo || isLoadingOpciones}
					className='w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-swiss/40 focus:border-swiss disabled:opacity-60 transition-all'
				/>

				{isOpen && tipo && !isLoadingOpciones && (
					<ul className='absolute z-10 w-full mt-1 bg-white border border-border rounded-xl shadow-lg max-h-60 overflow-auto'>
						{opcionesFiltradas.length > 0
							? (
								opcionesFiltradas.map(opcion => (
									<li
										key={opcion._id}
										onClick={() =>
										{
											setSelectedOption(opcion);
											setSearchTerm(opcion.nombre);
											setIsOpen(false);
										}}
										className='px-4 py-2.5 text-sm text-foreground hover:bg-swiss/10 cursor-pointer transition-colors'
									>
										{opcion.nombre}
									</li>
								))
							)
							: (
								<li className='px-4 py-3 text-sm text-muted text-center'>
									No se encontraron resultados
								</li>
							)}
					</ul>
				)}
			</div>

			<button
				type='submit'
				disabled={loading || !selectedOption}
				className='px-6 py-3 rounded-xl bg-swiss text-white text-sm font-semibold hover:bg-swiss-dark active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed transition-all shrink-0'
			>
				{loading ? 'Buscando...' : 'Buscar'}
			</button>
		</form>
	);
}
