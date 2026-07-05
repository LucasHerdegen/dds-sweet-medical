'use client';

import EmptyState from '@/components/ui/EmptyState';
import ErrorMessage from '@/components/ui/ErrorMessage';
import DateRangeFilter from '@/components/ui/FiltroRangoFechas';
import TurnoList from '@/components/ui/ListaTurnos';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Pagination from '@/components/ui/Paginacion';
import SearchBar, { SelectedCriterio } from '@/components/ui/SearchBar';
import { useUser } from '@/custom-hooks/useUser';
import type { Turno } from '@/utils/types/Turno';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { buscarTurnosPorCriterio } from '../../../services/turnos.service';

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
	
	// Filtros unificados
	const [selectedCriterios, setSelectedCriterios] = useState<SelectedCriterio[]>([]);
	const [fechaInicio, setFechaInicio] = useState('');
	const [fechaFin, setFechaFin] = useState('');

	const [turnos, setTurnos] = useState<Turno[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [hasBuscado, setHasBuscado] = useState(false);

	const [page, setPage] = useState(initialPage);
	const [itemsPerPage, setItemsPerPage] = useState(initialLimit);
	const [totalPages, setTotalPages] = useState(0);
	const [totalTurnos, setTotalTurnos] = useState(0);

	const updateURLParams = (newPage: number, newLimit: number) =>
	{
		const params = new URLSearchParams(searchParams.toString());
		params.set('page', newPage.toString());
		params.set('limit', newLimit.toString());
		router.replace(`${pathname}?${params.toString()}`);
	};

	const executeSearch = async (pageNum: number = 1, limitNum: number = itemsPerPage, currentSortBy: string = sortBy) =>
	{
		setLoading(true);
		setError(null);
		setHasBuscado(true);

		try
		{
			const queryCriterios: Record<string, string | string[]> = {};
			selectedCriterios.forEach(sc => {
				if (queryCriterios[sc.tipo]) {
					if (Array.isArray(queryCriterios[sc.tipo])) {
						(queryCriterios[sc.tipo] as string[]).push(sc.opcion._id);
					} else {
						queryCriterios[sc.tipo] = [queryCriterios[sc.tipo] as string, sc.opcion._id];
					}
				} else {
					queryCriterios[sc.tipo] = sc.opcion._id;
				}
			});
			if (fechaInicio) queryCriterios.inicio = fechaInicio;
			if (fechaFin) queryCriterios.fin = fechaFin;

			const data = await buscarTurnosPorCriterio(PACIENTE_ID, queryCriterios, pageNum, limitNum, currentSortBy);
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

	const handleSearchSubmit = (e?: React.FormEvent) => {
		if (e) e.preventDefault();
		executeSearch(1, itemsPerPage, sortBy);
	};

	const handlePageChange = (newPage: number) =>
	{
		executeSearch(newPage, itemsPerPage, sortBy);
	};

	const handleLimitChange = (newLimit: number) =>
	{
		setItemsPerPage(newLimit);
		if (hasBuscado)
		{
			executeSearch(1, newLimit, sortBy);
		} else
		{
			updateURLParams(page, newLimit);
		}
	};

	const handleRetry = () =>
	{
		executeSearch(page, itemsPerPage, sortBy);
	};

	const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		const newSortBy = e.target.value;
		setSortBy(newSortBy);
		if (hasBuscado) {
			executeSearch(1, itemsPerPage, newSortBy);
		}
	};

	return (
		<div className='max-w-6xl mx-auto space-y-8'>
			<div>
				<h1 className='text-2xl sm:text-3xl font-bold text-foreground'>
					Buscar Turnos
				</h1>
				<p className='text-muted text-sm mt-1'>
					Encontrá turnos disponibles por criterio de búsqueda y rango de fechas.
				</p>
			</div>

			<div className='bg-white rounded-2xl border border-border shadow-sm p-6 space-y-6'>
				<div className="space-y-4">
					<div>
						<h3 className="text-sm font-semibold text-foreground mb-2">Criterios de búsqueda</h3>
						<SearchBar 
							selectedCriterios={selectedCriterios} 
							onChange={setSelectedCriterios} 
							loading={loading} 
						/>
					</div>

					<div className="pt-2 border-t border-border">
						<h3 className="text-sm font-semibold text-foreground mb-2">Rango de fechas (Opcional)</h3>
						<DateRangeFilter
							inicio={fechaInicio}
							fin={fechaFin}
							onChange={(inicio, fin) => {
								setFechaInicio(inicio);
								setFechaFin(fin);
							}}
							loading={loading}
						/>
					</div>
				</div>

				<div className="flex justify-end pt-4 border-t border-border">
					<button
						type='button'
						onClick={handleSearchSubmit}
						disabled={loading || (selectedCriterios.length === 0 && !fechaInicio && !fechaFin)}
						className='px-8 py-3 rounded-xl bg-swiss text-white text-sm font-semibold hover:bg-swiss-dark active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed transition-all'
					>
						{loading ? 'Buscando...' : 'Buscar Turnos'}
					</button>
				</div>
			</div>

			<section aria-label='Resultados de búsqueda'>
				{loading && <LoadingSpinner message='Buscando turnos disponibles...' />}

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
									onChange={handleSortChange}
									className='px-3 py-1.5 text-sm border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-swiss/40 cursor-pointer'
								>
									<option value=''>Relevancia (Por defecto)</option>
									<option value='fechaAsc'>Más recientes primero</option>
									<option value='fechaDesc'>Más antiguos primero</option>
									<option value='precioAsc'>Menor Precio</option>
									<option value='precioDesc'>Mayor Precio</option>
								</select>
							</div>
						</div>
						<TurnoList
							turnos={turnos}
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
