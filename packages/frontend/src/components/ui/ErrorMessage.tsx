'use client';

interface Props
{
	message: string;
	onRetry?: () => void;
}

export default function ErrorMessage({ message, onRetry }: Props)
{
	return (
		<div
			className='flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl
                 bg-danger/5 border border-danger/20 text-danger'
			role='alert'
		>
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
					d='M12 9v3.75m-9.303 3.376c-.866 1.5.217
             3.374 1.948 3.374h14.71c1.73 0 2.813-1.874
             1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898
             0L2.697 16.126zM12 15.75h.007v.008H12v-.008z'
				/>
			</svg>

			<p className='text-sm font-medium flex-1 text-center sm:text-left'>{message}</p>

			{onRetry && (
				<button
					onClick={onRetry}
					className='shrink-0 px-4 py-2 text-sm font-semibold rounded-lg
                     bg-danger text-white hover:bg-danger/90
                     transition-colors cursor-pointer'
				>
					Reintentar
				</button>
			)}
		</div>
	);
}
