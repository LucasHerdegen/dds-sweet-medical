import Button from '../ui/Button';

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

export default function PanelNotificacion({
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
}: PanelNotificacionProps)
{
	return (
		<div
			role='toolbar'
			aria-label='Controles de la bandeja de notificaciones'
			className='flex flex-col md:flex-row gap-4 justify-between items-center p-4 bg-swiss border-b'
		>
			<div>
				<nav aria-label='Filtros de notificaciones'>
					<ul className='flex gap-4 items-center'>
						<li>
							<button
								aria-pressed={filtroActual === 'todas'}
								className={`px-2 py-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition-shadow ${
									filtroActual === 'todas'
										? 'font-bold text-white flex gap-2'
										: 'flex gap-2 text-white/60 cursor-pointer hover:text-gray-200'
								}`}
								onClick={() => onFiltroChange('todas')}
							>
								Todas
							</button>
						</li>
						<li>
							<button
								aria-pressed={filtroActual === 'no-leidas'}
								className={`px-2 py-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition-shadow ${
									filtroActual === 'no-leidas'
										? 'font-bold text-white flex gap-2'
										: 'flex gap-2 text-white/60 cursor-pointer hover:text-gray-200'
								}`}
								onClick={() => onFiltroChange('no-leidas')}
							>
								Nuevas
							</button>
						</li>
						<li>
							<button
								aria-pressed={filtroActual === 'leidas'}
								className={`px-2 py-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition-shadow ${
									filtroActual === 'leidas'
										? 'font-bold text-white flex gap-2'
										: 'flex gap-2 text-white/60 cursor-pointer hover:text-gray-200'
								}`}
								onClick={() => onFiltroChange('leidas')}
							>
								Antiguas
							</button>
						</li>
					</ul>
				</nav>
			</div>

			<div>
				<input
					type='text'
					placeholder='Remitente o contenido...'
					aria-label='Buscar notificaciones por remitente o contenido'
					value={busqueda}
					onChange={e => onBusquedaChange(e.target.value)}
					className='bg-white/10 px-3 py-1 rounded-md text-sm outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white text-white placeholder:text-white/70 transition-shadow'
				/>
			</div>

			<div className='flex gap-4 items-center'>
				<div className='flex items-center'>
					<label htmlFor='select-orden' className='text-xs text-white/60 mr-1'>Ordenar</label>
					<select
						id='select-orden'
						className='bg-transparent text-white border border-white/20 rounded-md p-1 text-sm cursor-pointer outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition-shadow'
						value={ordenActual}
						onChange={e => onOrdenChange(e.target.value as 'recientes' | 'antiguas')}
					>
						<option value='recientes' className='bg-gray-100 text-black'>Recientes</option>
						<option value='antiguas' className='bg-gray-100 text-black'>Antiguas</option>
					</select>
				</div>

				<div className='flex items-center'>
					<label htmlFor='select-limite' className='text-xs text-white/60 mr-1'>Mostrar</label>
					<select
						id='select-limite'
						className='bg-transparent text-white border border-white/20 rounded-md p-1 text-sm cursor-pointer outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition-shadow'
						value={limiteActual}
						onChange={e => onLimiteChange(Number(e.target.value))}
					>
						<option value={5} className='bg-gray-100 text-black'>5 filas</option>
						<option value={10} className='bg-gray-100 text-black'>10 filas</option>
						<option value={20} className='bg-gray-100 text-black'>20 filas</option>
					</select>
				</div>

				{notificacionesNoLeidas > 0 && (
					<Button
						text='Marcar todas como leídas'
						onClick={onMarkAllAsRead}
						bgColor='bg-white/20'
						textColor='text-white'
						className='text-xs !py-1 !px-3 font-semibold hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white'
					/>
				)}
			</div>
		</div>
	);
}
