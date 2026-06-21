'use client';

import EmptyState from '@/components/ui/EmptyState';
import ErrorMessage from '@/components/ui/ErrorMessage';
import DateRangeFilter from '@/components/ui/FiltroRangoFechas';
import TurnoList from '@/components/ui/ListaTurnos';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Pagination from '@/components/ui/Paginacion';
import SearchBar from '@/components/ui/SearchBar';
import { useUser } from '@/custom-hooks/useUser';
import type { Turno } from '@/utils/types/Turno';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { buscarTurnosPorCriterio, buscarTurnosPorPeriodo } from '../../../services/turnos.service';

type SearchMode = 'criterio' | 'periodo';

export default function BuscarTurnosPage()
{
	const { user } = useUser();
	const PACIENTE_ID = user?.rolId || '';
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const initialPage = Number(searchParams.get('page')) || 1;
	const initialLimit = Number(searchParams.get('limit')) || 10;

	const [sortBy, setSortBy] = useState<string>('');
	const [searchMode, setSearchMode] = useState<SearchMode>('criterio');
	const [turnos, setTurnos] = useState<Turno[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [hasBuscado, setHasBuscado] = useState(false);

	const [page, setPage] = useState(initialPage);
	const [itemsPerPage, setItemsPerPage] = useState(initialLimit);
	const [totalPages, setTotalPages] = useState(0);
	const [totalTurnos, setTotalTurnos] = useState(0);

	const [lastCriterio, setLastCriterio] = useState('');
	const [lastInicio, setLastInicio] = useState('');
	const [lastFin, setLastFin] = useState('');

	const updateURLParams = (newPage: number, newLimit: number) =>
	{
		const params = new URLSearchParams(searchParams.toString());
		params.set('page', newPage.toString());
		params.set('limit', newLimit.toString());
		router.replace(`${pathname}?${params.toString()}`);
	};

	const handleSearchCriterio = async (criterio: string, pageNum: number = 1, limitNum: number = itemsPerPage) =>
	{
		setLoading(true);
		setError(null);
		setLastCriterio(criterio);
		setHasBuscado(true);

		try
		{
			const data = await buscarTurnosPorCriterio(PACIENTE_ID, criterio, pageNum, limitNum);
			setTurnos(data.turnos);
			setPage(data.numeroDePagina);
			setTotalPages(data.totalPaginas);
			setTotalTurnos(data.totalTurnos);
			updateURLParams(data.numeroDePagina, limitNum);
		} catch (err: unknown)
		{
			const axiosErr = err as {
				response?: { status?: number; data?: { message?: string; }; };
			};
			const status = axiosErr?.response?.status;
			const mensaje = axiosErr?.response?.data?.message ?? '';
			const esNoEncontrado = status === 404 || mensaje.toLowerCase().includes('no se han encontrado');

			setTurnos([]);
			setTotalPages(0);
			setTotalTurnos(0);

			if (esNoEncontrado)
			{
				setError(null);
			} else
			{
				setError('Ocurrió un error al buscar turnos. Verificá que el backend esté corriendo.');
			}
		} finally
		{
			setLoading(false);
		}
	};

	const handleSearchPeriodo = async (inicio: string, fin: string, pageNum: number = 1, limitNum: number = itemsPerPage) =>
	{
		setLoading(true);
		setError(null);
		setLastInicio(inicio);
		setLastFin(fin);
		setHasBuscado(true);

		try
		{
			const data = await buscarTurnosPorPeriodo(PACIENTE_ID, inicio, fin, pageNum, limitNum);
			setTurnos(data.turnos);
			setPage(data.numeroDePagina);
			setTotalPages(data.totalPaginas);
			setTotalTurnos(data.totalTurnos);
			updateURLParams(data.numeroDePagina, limitNum);
		} catch (err: unknown)
		{
			const axiosErr = err as {
				response?: { status?: number; data?: { message?: string; }; };
			};
			const status = axiosErr?.response?.status;
			const mensaje = axiosErr?.response?.data?.message ?? '';
			const esNoEncontrado = status === 404 || mensaje.toLowerCase().includes('no se han encontrado');

			setTurnos([]);
			setTotalPages(0);
			setTotalTurnos(0);

			if (esNoEncontrado)
			{
				setError(null);
			} else
			{
				setError('Ocurrió un error al buscar turnos. Verificá que el backend esté corriendo.');
			}
		} finally
		{
			setLoading(false);
		}
	};

	const handlePageChange = (newPage: number) =>
	{
		if (searchMode === 'criterio')
		{
			handleSearchCriterio(lastCriterio, newPage, itemsPerPage);
		} else
		{
			handleSearchPeriodo(lastInicio, lastFin, newPage, itemsPerPage);
		}
	};

	const handleLimitChange = (newLimit: number) =>
	{
		setItemsPerPage(newLimit);
		if (hasBuscado)
		{
			if (searchMode === 'criterio')
			{
				handleSearchCriterio(lastCriterio, 1, newLimit);
			} else
			{
				handleSearchPeriodo(lastInicio, lastFin, 1, newLimit);
			}
		} else
		{
			updateURLParams(page, newLimit);
		}
	};

	const handleRetry = () =>
	{
		if (searchMode === 'criterio' && lastCriterio)
		{
			handleSearchCriterio(lastCriterio, page, itemsPerPage);
		} else if (searchMode === 'periodo' && lastInicio && lastFin)
		{
			handleSearchPeriodo(lastInicio, lastFin, page, itemsPerPage);
		}
	};

	const handleModeChange = (mode: SearchMode) =>
	{
		setSearchMode(mode);
		setTurnos([]);
		setError(null);
		setHasBuscado(false);
		setPage(1);
		setTotalPages(0);
		setTotalTurnos(0);
	};

	const getSortedTurnos = () =>
	{
		if (!sortBy) return turnos;
		return [...turnos].sort((a, b) =>
		{
			switch (sortBy)
			{
				case 'precioAsc':
					return a.costo - b.costo;
				case 'precioDesc':
					return b.costo - a.costo;
				case 'alfaAsc':
					return a.medico.nombre.localeCompare(b.medico.nombre);
				case 'alfaDesc':
					return b.medico.nombre.localeCompare(a.medico.nombre);
				default:
					return 0;
			}
		});
	};

	return (
		<div className='max-w-6xl mx-auto space-y-8'>
			<div>
				<h1 className='text-2xl sm:text-3xl font-bold text-foreground'>
					Buscar Turnos
				</h1>
				<p className='text-muted text-sm mt-1'>
					Encontrá turnos disponibles por criterio de búsqueda o por rango de fechas.
				</p>
			</div>

			<div className='bg-white rounded-2xl border border-border shadow-sm p-6 space-y-5'>
				<div className='flex gap-1 bg-surface rounded-xl p-1' role='tablist'>
					<button
						role='tab'
						aria-selected={searchMode === 'criterio'}
						onClick={() => handleModeChange('criterio')}
						className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
							searchMode === 'criterio' ? 'bg-white text-swiss shadow-sm' : 'text-muted hover:text-foreground'
						}`}
					>
						🔍 Por criterio
					</button>
					<button
						role='tab'
						aria-selected={searchMode === 'periodo'}
						onClick={() => handleModeChange('periodo')}
						className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
							searchMode === 'periodo' ? 'bg-white text-swiss shadow-sm' : 'text-muted hover:text-foreground'
						}`}
					>
						📅 Por periodo
					</button>
				</div>

				{searchMode === 'criterio'
					? <SearchBar onSearch={criterio => handleSearchCriterio(criterio, 1, itemsPerPage)} loading={loading} />
					: (
						<DateRangeFilter
							onFilter={(inicio, fin) => handleSearchPeriodo(inicio, fin, 1, itemsPerPage)}
							loading={loading}
						/>
					)}
			</div>

			<section aria-label='Resultados de búsqueda'>
				{loading && <LoadingSpinner />}

				{!loading && error && <ErrorMessage message={error} onRetry={handleRetry} />}

				{!loading && !error && hasBuscado && turnos.length === 0 && <EmptyState />}

				{!loading && !error && turnos.length > 0 && (
					<>
						<div className='flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4'>
							<p className='text-sm text-muted'>
								Se encontraron <span className='font-semibold text-foreground'>{totalTurnos}</span>{' '}
								turno(s) disponible(s)
							</p>
							<div className='flex items-center gap-2'>
								<label htmlFor='sort-select' className='text-sm font-medium text-muted whitespace-nowrap'>
									Ordenar por:
								</label>
								<select
									id='sort-select'
									value={sortBy}
									onChange={e => setSortBy(e.target.value)}
									className='px-3 py-1.5 text-sm border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-swiss/40 cursor-pointer'
								>
									<option value=''>Relevancia (Por defecto)</option>
									<option value='precioAsc'>Menor Precio</option>
									<option value='precioDesc'>Mayor Precio</option>
									<option value='alfaAsc'>Médico (A-Z)</option>
									<option value='alfaDesc'>Médico (Z-A)</option>
								</select>
							</div>
						</div>
						<TurnoList
							turnos={getSortedTurnos()}
							onTurnoClick={turno => router.push('/paciente/reservar-turno/' + turno.id)}
						/>
						<Pagination
							currentPage={page}
							totalPages={totalPages}
							totalItems={totalTurnos}
							itemsPerPage={itemsPerPage}
							onPageChange={handlePageChange}
							onLimitChange={handleLimitChange}
						/>
					</>
				)}
			</section>
		</div>
	);
}

// Hago una aclaracion --> El tema del ordenamiento por precios medio que se pasa por los huevos que los turnos se van cargando por paginas por temas de performance, asi que lo dejo para seguir pensando mas adelante
