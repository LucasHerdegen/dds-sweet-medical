'use client';

import type { Turno } from '@/app/types/Turno';
import EmptyState from '@/components/ui/EmptyState';
import ErrorMessage from '@/components/ui/ErrorMessage';
import DateRangeFilter from '@/components/ui/FiltroRangoFechas';
import TurnoList from '@/components/ui/ListaTurnos';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Pagination from '@/components/ui/Paginacion';
import SearchBar from '@/components/ui/SearchBar';
import { buscarTurnosPorCriterio, buscarTurnosPorPeriodo } from '@/lib/api/turnosApi';
import { useState } from 'react';

// TODO: Reemplazar con el ID real del paciente logueado
const PACIENTE_ID = '6a14a66c93c749b2b2e26630';
const ITEMS_PER_PAGE = 10;

type SearchMode = 'criterio' | 'periodo';

export default function BuscarTurnosPage()
{
	// Estado de búsqueda
	const [searchMode, setSearchMode] = useState<SearchMode>('criterio');
	const [turnos, setTurnos] = useState<Turno[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [hasBuscado, setHasBuscado] = useState(false);

	// Paginación
	const [page, setPage] = useState(1);
	const [totalPages, setTotalPages] = useState(0);
	const [totalTurnos, setTotalTurnos] = useState(0);

	// Guardar último criterio para repaginar
	const [lastCriterio, setLastCriterio] = useState('');
	const [lastInicio, setLastInicio] = useState('');
	const [lastFin, setLastFin] = useState('');

	// ------- Búsqueda por criterio -------
	const handleSearchCriterio = async (criterio: string, pageNum: number = 1) =>
	{
		setLoading(true);
		setError(null);
		setLastCriterio(criterio);
		setHasBuscado(true);

		try
		{
			const data = await buscarTurnosPorCriterio(PACIENTE_ID, criterio, pageNum, ITEMS_PER_PAGE);
			setTurnos(data.turnos);
			setPage(data.numeroDePagina);
			setTotalPages(data.totalPaginas);
			setTotalTurnos(data.totalTurnos);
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

	// ------- Búsqueda por periodo -------
	const handleSearchPeriodo = async (inicio: string, fin: string, pageNum: number = 1) =>
	{
		setLoading(true);
		setError(null);
		setLastInicio(inicio);
		setLastFin(fin);
		setHasBuscado(true);

		try
		{
			const data = await buscarTurnosPorPeriodo(PACIENTE_ID, inicio, fin, pageNum, ITEMS_PER_PAGE);
			setTurnos(data.turnos);
			setPage(data.numeroDePagina);
			setTotalPages(data.totalPaginas);
			setTotalTurnos(data.totalTurnos);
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

	// ------- Cambio de página -------
	const handlePageChange = (newPage: number) =>
	{
		if (searchMode === 'criterio')
		{
			handleSearchCriterio(lastCriterio, newPage);
		} else
		{
			handleSearchPeriodo(lastInicio, lastFin, newPage);
		}
	};

	// ------- Reintentar -------
	const handleRetry = () =>
	{
		if (searchMode === 'criterio' && lastCriterio)
		{
			handleSearchCriterio(lastCriterio, page);
		} else if (searchMode === 'periodo' && lastInicio && lastFin)
		{
			handleSearchPeriodo(lastInicio, lastFin, page);
		}
	};

	// ------- Cambiar modo -------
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

	return (
		<div className='max-w-6xl mx-auto space-y-8'>
			{/* Título */}
			<div>
				<h1 className='text-2xl sm:text-3xl font-bold text-foreground'>
					Buscar Turnos
				</h1>
				<p className='text-muted text-sm mt-1'>
					Encontrá turnos disponibles por criterio de búsqueda o por rango de fechas.
				</p>
			</div>

			{/* Tabs de modo de búsqueda */}
			<div className='bg-white rounded-2xl border border-border shadow-sm p-6 space-y-5'>
				<div className='flex gap-1 bg-surface rounded-xl p-1' role='tablist'>
					<button
						role='tab'
						aria-selected={searchMode === 'criterio'}
						onClick={() => handleModeChange('criterio')}
						className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer
              ${
							searchMode === 'criterio'
								? 'bg-white text-swiss shadow-sm'
								: 'text-muted hover:text-foreground'
						}`}
					>
						🔍 Por criterio
					</button>
					<button
						role='tab'
						aria-selected={searchMode === 'periodo'}
						onClick={() => handleModeChange('periodo')}
						className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer
              ${
							searchMode === 'periodo'
								? 'bg-white text-swiss shadow-sm'
								: 'text-muted hover:text-foreground'
						}`}
					>
						📅 Por periodo
					</button>
				</div>

				{/* Formulario de búsqueda según modo */}
				{searchMode === 'criterio'
					? (
						<SearchBar
							onSearch={criterio => handleSearchCriterio(criterio)}
							loading={loading}
						/>
					)
					: (
						<DateRangeFilter
							onFilter={(inicio, fin) => handleSearchPeriodo(inicio, fin)}
							loading={loading}
						/>
					)}
			</div>

			{/* Resultados */}
			<section aria-label='Resultados de búsqueda'>
				{/* Loading */}
				{loading && <LoadingSpinner />}

				{/* Error */}
				{!loading && error && <ErrorMessage message={error} onRetry={handleRetry} />}

				{/* Sin resultados */}
				{!loading && !error && hasBuscado && turnos.length === 0 && <EmptyState />}

				{/* Lista de turnos */}
				{!loading && !error && turnos.length > 0 && (
					<>
						<div className='flex items-center justify-between mb-4'>
							<p className='text-sm text-muted'>
								Se encontraron <span className='font-semibold text-foreground'>{totalTurnos}</span>
								{' turno(s) disponible(s)'}
							</p>
						</div>

						<TurnoList turnos={turnos} />

						<Pagination
							currentPage={page}
							totalPages={totalPages}
							totalItems={totalTurnos}
							itemsPerPage={ITEMS_PER_PAGE}
							onPageChange={handlePageChange}
						/>
					</>
				)}

				{/* Estado inicial */}
				{!loading && !error && !hasBuscado && (
					<div className='flex flex-col items-center justify-center py-16 text-center gap-3'>
						<div className='w-20 h-20 rounded-full bg-swiss-light flex items-center justify-center'>
							<svg
								xmlns='http://www.w3.org/2000/svg'
								className='w-10 h-10 text-swiss'
								fill='none'
								viewBox='0 0 24 24'
								stroke='currentColor'
								strokeWidth={1.5}
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									d='M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5'
								/>
							</svg>
						</div>
						<h2 className='text-lg font-semibold text-foreground'>
							Comenzá tu búsqueda
						</h2>
						<p className='text-muted text-sm max-w-md'>
							Usá el buscador de arriba para encontrar turnos disponibles por médico, especialidad, práctica o
							sede. También podés filtrar por rango de fechas.
						</p>
					</div>
				)}
			</section>
		</div>
	);
}
