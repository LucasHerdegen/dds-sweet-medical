import Snackbar from '../Snackbar';

interface ErrorSnackbarProps
{
	mensaje: string;
	cerrar: () => void;
}

function ErrorSnackbar({ mensaje, cerrar }: ErrorSnackbarProps)
{
	return (
		<Snackbar
			classNameContenedor='bg-red-50 border-red-200 text-red-600'
			classNameBotonDeCerrado='text-red-400 hover:text-red-700 hover:bg-red-100'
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
						d='M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z'
					/>
				</svg>
			}
			mensaje={mensaje}
			cerrar={cerrar}
		>
		</Snackbar>
	);
}

export default ErrorSnackbar;
