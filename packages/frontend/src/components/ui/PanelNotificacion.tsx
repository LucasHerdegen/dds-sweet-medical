import React from 'react';

interface PanelNotificacionProps
{
	filtroActual: 'todas' | 'leidas' | 'no-leidas';
	onFiltroChange: (nuevoFiltro: 'todas' | 'leidas' | 'no-leidas') => void;
	ordenActual: 'recientes' | 'antiguas';
	onOrdenChange: (nuevoOrden: 'recientes' | 'antiguas') => void;
	busqueda: string;
	onBusquedaChange: (v: string) => void;
	limiteActual: number;
	onLimiteChange: (numeroLimite: number) => void;
	onMarkAllAsRead: () => Promise<void>;
	notificacionesNoLeidas: number;
}

export const PanelNotificacion: React.FC<PanelNotificacionProps> = ({
	filtroActual,
	onFiltroChange,
	ordenActual,
	onOrdenChange,
	busqueda,
	onBusquedaChange,
	limiteActual,
	onLimiteChange,
	onMarkAllAsRead,
	notificacionesNoLeidas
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
			<div className='flex gap-4 items-center'>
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
							Recientes
						</option>
						<option
							value='antiguas'
							className='bg-gray-100 text-black'
						>
							Antiguas
						</option>
					</select>
				</label>
				<label>
					<span className='text-xs text-white/60 mr-1'>Mostrar</span>
					<select
						className='bg-transparent text-white border border-white/20 rounded-md p-1 text-sm cursor-pointer outline-none'
						value={limiteActual}
						onChange={e => onLimiteChange(Number(e.target.value))}
					>
						<option value={5} className='bg-gray-100 text-black'>5 filas</option>
						<option value={10} className='bg-gray-100 text-black'>10 filas</option>
						<option value={20} className='bg-gray-100 text-black'>20 filas</option>
					</select>
				</label>
				{notificacionesNoLeidas > 0 && (
					<button
						onClick={onMarkAllAsRead}
						className='text-xs bg-white/20 hover:bg-white/30 text-white font-semibold py-1 px-3 rounded transition-colors cursor-pointer'
					>
						Marcar todas como leidas
					</button>
				)}
			</div>
		</div>
	);
};
