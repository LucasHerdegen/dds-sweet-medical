'use client';

import { CriterioOption, getCriterios } from '@/services/turnos.service';
import { useEffect, useRef, useState } from 'react';
import { useUser } from '@/custom-hooks/useUser';

export interface SelectedCriterio {
	tipo: string;
	opcion: CriterioOption;
}

interface Props {
	selectedCriterios: SelectedCriterio[];
	onChange: (criterios: SelectedCriterio[]) => void;
	loading?: boolean;
}

export default function SearchBar({ selectedCriterios, onChange, loading = false }: Props) {
	const [tipo, setTipo] = useState<string>('');
	const { user } = useUser();
	const PACIENTE_ID = user?.rolId || '';

	const [opciones, setOpciones] = useState<CriterioOption[]>([]);
	const [isLoadingOpciones, setIsLoadingOpciones] = useState(false);
	const [searchTerm, setSearchTerm] = useState('');
	const [isOpen, setIsOpen] = useState(false);

	const dropdownRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	useEffect(() => {
		if (!tipo) {
			// eslint-disable-next-line react-hooks/set-state-in-effect
			setOpciones([]);
			return;
		}

		const fetchOpciones = async () => {
			setIsLoadingOpciones(true);
			try {
				const data = await getCriterios(tipo, PACIENTE_ID);
				setOpciones(data);
			} catch (error) {
				console.error('Error al obtener criterios:', error);
			} finally {
				setIsLoadingOpciones(false);
			}
		};

		fetchOpciones();
		setSearchTerm('');
	}, [tipo, PACIENTE_ID]);

	// Filter out options that are already selected
	const opcionesDisponibles = opciones.filter(op => 
		!selectedCriterios.some(sc => sc.opcion._id === op._id)
	);
	
	const opcionesFiltradas = opcionesDisponibles.filter(op => op.nombre.toLowerCase().includes(searchTerm.toLowerCase()));

	const handleAddCriterio = (opcion: CriterioOption) => {
		if (tipo) {
			onChange([...selectedCriterios, { tipo, opcion }]);
			setSearchTerm('');
			setIsOpen(false);
			setTipo('');
		}
	};

	const handleRemoveCriterio = (idToRemove: string) => {
		onChange(selectedCriterios.filter(sc => sc.opcion._id !== idToRemove));
	};

	const getTipoLabel = (tipoKey: string) => {
		switch (tipoKey) {
			case 'medico': return 'Médico';
			case 'sede': return 'Sede';
			case 'especialidad': return 'Especialidad / Práctica';
			default: return tipoKey;
		}
	};

	return (
		<div className="flex flex-col gap-3 w-full">
			{selectedCriterios.length > 0 && (
				<div className="flex flex-wrap gap-2 mb-2">
					{selectedCriterios.map((sc) => (
						<div key={sc.opcion._id} className="flex items-center gap-2 px-3 py-1.5 bg-swiss/10 text-swiss rounded-full text-sm font-medium border border-swiss/20">
							<span className="opacity-70 text-xs uppercase tracking-wider">{getTipoLabel(sc.tipo)}:</span>
							<span>{sc.opcion.nombre}</span>
							<button
								type="button"
								onClick={() => handleRemoveCriterio(sc.opcion._id)}
								className="ml-1 w-5 h-5 flex items-center justify-center rounded-full hover:bg-swiss/20 text-swiss transition-colors"
								aria-label="Remove filter"
							>
								&times;
							</button>
						</div>
					))}
				</div>
			)}
			
			<div className='flex flex-col sm:flex-row gap-3 w-full'>
				<div className='sm:w-1/3'>
					<select
						value={tipo}
						onChange={e => setTipo(e.target.value)}
						disabled={loading}
						className='w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-swiss/40 focus:border-swiss disabled:opacity-60 transition-all cursor-pointer appearance-none'
					>
						<option value='' disabled>Añadir filtro de...</option>
						<option value='medico'>Médico</option>
						<option value='sede'>Sede</option>
						<option value='especialidad'>Especialidad / Práctica</option>
					</select>
				</div>

				<div className='relative flex-1' ref={dropdownRef}>
					<input
						type='text'
						value={searchTerm}
						onChange={e => {
							setSearchTerm(e.target.value);
							setIsOpen(true);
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
											onClick={() => handleAddCriterio(opcion)}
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
			</div>
		</div>
	);
}
