import React from 'react';

interface PanelNotificacionProps
{
	filtroActual: 'todas' | 'leidas' | 'no-leidas';
	onFiltroChange: (nuevoFiltro: 'todas' | 'leidas' | 'no-leidas') => void;
	ordenActual: 'recientes' | 'antiguas';
	onOrdenChange: (nuevoOrden: 'recientes' | 'antiguas') => void;
	busqueda: string;
	onBusquedaChange: (v: string) => void;
}

export const PanelNotificacion: React.FC<PanelNotificacionProps> = ({
	filtroActual,
	onFiltroChange,
	ordenActual,
	onOrdenChange,
	busqueda,
	onBusquedaChange
}) =>
{
	return (
		<div className='flex justify-between items-center p-4 bg-swiss border-b'>
			<div>
				<ul className='flex gap-4 items-center'>
					<li>
						<button
							className={filtroActual === 'todas'
								? 'font-bold text-white flex gap-2 hover:text-gray-200'
								: 'flex gap-2 hover:text-gray-200 text-white/60 cursor-pointer'}
							onClick={() => onFiltroChange('todas')}
						>
							Todas
						</button>
					</li>
					<li>
						<button
							className={filtroActual === 'no-leidas'
								? 'font-bold text-white flex gap-2 hover:text-gray-200'
								: 'flex gap-2 hover:text-gray-200 text-white/60 cursor-pointer'}
							onClick={() => onFiltroChange('no-leidas')}
						>
							Nuevas
						</button>
					</li>
					<li>
						<button
							className={filtroActual === 'leidas'
								? 'font-bold text-white flex gap-2 hover:text-gray-200'
								: 'flex gap-2 hover:text-gray-200 text-white/60 cursor-pointer'}
							onClick={() => onFiltroChange('leidas')}
						>
							Antiguas
						</button>
					</li>
				</ul>
			</div>
			<div>
				<input
					type='text'
					placeholder='Remitente o contenido...'
					value={busqueda}
					onChange={e => onBusquedaChange(e.target.value)}
					className='bg-white/10 px-3 py-1 rounded-md text-sm outline-none focus:ring-2 focus:ring-white/50 text-white placeholder:text-white/70'
				/>
			</div>
			<div>
				<label>
					<span className='text-xs text-white/60 mr-1'>Ordenar</span>
					<select
						className='bg-transparent text-white border border-white/20 rounded-md p-1 text-sm cursor-pointer outline-none'
						value={ordenActual}
						onChange={e => onOrdenChange(e.target.value as 'recientes' | 'antiguas')}
					>
						<option
							value='recientes'
							className='bg-gray-100 text-black'
						>
							Mas recientes
						</option>
						<option
							value='antiguas'
							className='bg-gray-100 text-black'
						>
							Mas antiguas
						</option>
					</select>
				</label>
			</div>
		</div>
	);
};
