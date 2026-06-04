import Snackbar from './Snackbar';

interface AdvertenciaSnackbarProps
{
	mensaje: string;
	cerrar: () => void;
}

function AdvertenciaSnackbar({ mensaje, cerrar }: AdvertenciaSnackbarProps)
{
	return (
		<Snackbar
			classNameContenedor='bg-orange-50 border-orange-200 text-orange-700'
			classNameBotonDeCerrado='text-orange-400 hover:text-orange-700 hover:bg-orange-100'
			icono={
				<svg
					xmlns='http://www.w3.org/2000/svg'
					className='w-6 h-6 shrink-0'
					fill='none'
					viewBox='0 0 24 24'
					stroke='currentColor'
					strokeWidth={2}
				>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
					/>
				</svg>
			}
			mensaje={mensaje}
			cerrar={cerrar}
		>
		</Snackbar>
	);
}

export default AdvertenciaSnackbar;
