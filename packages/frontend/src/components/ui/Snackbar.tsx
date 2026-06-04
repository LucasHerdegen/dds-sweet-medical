import { ReactNode } from 'react';

interface SnackbarProps
{
	classNameContenedor: string;
	classNameBotonDeCerrado: string;
	icono: ReactNode;
	mensaje: string;
	cerrar: () => void;
}

function Snackbar({ classNameContenedor, icono, mensaje, classNameBotonDeCerrado, cerrar }: SnackbarProps)
{
	return (
		<div
			className={`flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl border shadow-xl animate-in slide-in-fro-8 fade-in duration-300 w-full ${classNameContenedor}`}
			role='alert'
		>
			{icono}
			<p className='text-sm font-medium flex-1 text-left'>{mensaje}</p>
			<div className='flex items-center gap-2 shrink-0'>
				{cerrar && (
					<button
						onClick={cerrar}
						className={`p-1.5 rounded-lg transition-colors cursor-pointer ${classNameBotonDeCerrado}`}
						title='Cerrar'
					>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							className='h-5 w-5'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
							strokeWidth={2}
						>
							<path strokeLinecap='round' strokeLinejoin='round' d='M6 18L18 6M6 6l12 12' />
						</svg>
					</button>
				)}
			</div>
		</div>
	);
}

export default Snackbar;
